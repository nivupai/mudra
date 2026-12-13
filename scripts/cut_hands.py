"""Cut every mudra photo out of its green screen.

Reads public/mudras/<slug>/<n>.jpg and writes public/mudras-cut/<slug>/<n>.webp:
the hand on a transparent background, cropped to its bounds, with the arm
faded out where it runs off the picture, the green bounce taken off the skin
and a slight warm grade.

The cloth is told from the hand by how green a pixel is as a ratio (green
over the larger of red and blue), not as a difference, so skin in shadow is
not mistaken for a dark fold of the cloth.

    pip install opencv-python numpy Pillow
    python3 scripts/cut_hands.py
"""
import cv2, numpy as np, os, sys, glob
from PIL import Image
ROOT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','public')
SRC=os.path.join(ROOT,'mudras'); DST=os.path.join(ROOT,'mudras-cut')
SCALE = 2       # work at twice the photo's size so the edge of the cut is smooth
MAX_SIDE = 560  # the longest side of a saved cut-out

def key(path):
    small = cv2.imread(path)
    bgr = cv2.resize(small, None, fx=SCALE, fy=SCALE, interpolation=cv2.INTER_CUBIC)
    h, w = bgr.shape[:2]
    f = bgr.astype(np.float32)
    B, G, R = f[..., 0], f[..., 1], f[..., 2]
    mx = np.maximum(R, B)
    # how green a pixel is, as a ratio, so that a dark fold of the cloth and a
    # bright one read the same and skin in shadow is not mistaken for cloth
    ratio = (G + 10) / (mx + 10)
    cloth = ratio[ratio > 1.25]
    r0 = float(np.median(cloth)) if cloth.size > 0.1 * ratio.size else 1.8
    lo = 1.10
    hi = lo + 0.50 * (r0 - lo)
    a = 1 - np.clip((ratio - lo) / (hi - lo), 0, 1)
    # a region only counts as background if it holds real cloth; weakly green
    # patches enclosed in the hand (shadow between fingers, green bounce) are skin
    # Only small patches away from the picture's edge are ever given back.
    seed = ratio > lo + 0.75 * (r0 - lo)
    bg = (a < 0.5).astype(np.uint8)
    n, lab, st, _ = cv2.connectedComponentsWithStats(bg, 4)
    seeds = np.bincount(lab[seed], minlength=n)
    for i in range(1, n):
        x, y, bw, bh, area = st[i]
        on_edge = x == 0 or y == 0 or x + bw >= w or y + bh >= h
        if not on_edge and area < 0.025 * h * w and seeds[i] < max(12, 0.04 * area):
            a[lab == i] = 1
    # keep the hand(s), drop specks
    m = (a > 0.5).astype(np.uint8)
    m = cv2.morphologyEx(m, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
    n, lab, st, _ = cv2.connectedComponentsWithStats(m, 8)
    keep = np.zeros_like(m)
    if n > 1:
        areas = st[1:, cv2.CC_STAT_AREA]
        big = areas.max()
        for i in range(1, n):
            if st[i, cv2.CC_STAT_AREA] >= max(0.08 * big, 625 * SCALE * SCALE):
                keep[lab == i] = 1
    near = cv2.dilate(keep, np.ones((5, 5), np.uint8)).astype(np.float32)
    alpha = cv2.erode(a * near, np.ones((3, 3), np.uint8))   # step inside the green fringe
    alpha = cv2.GaussianBlur(alpha, (0, 0), 1.5)             # and round off the blocky edge
    alpha = np.clip((alpha - 0.30) / 0.55, 0, 1)
    # fade where an arm runs off the picture
    for side in range(4):
        line = [keep[0, :], keep[h - 1, :], keep[:, 0], keep[:, w - 1]][side]
        if line.sum() < 24 * SCALE:
            continue
        idx = np.where(line > 0)[0]
        lo_i, hi_i = max(idx.min() - 40 * SCALE, 0), idx.max() + 40 * SCALE
        L = 70.0 * SCALE
        if side < 2:
            d = np.arange(h, dtype=np.float32) if side == 0 else np.arange(h, dtype=np.float32)[::-1]
            ramp = np.clip(d / L, 0, 1)[:, None] * np.ones((1, w), np.float32)
            sel = np.zeros((h, w), np.float32); sel[:, lo_i:hi_i + 1] = 1
        else:
            d = np.arange(w, dtype=np.float32) if side == 2 else np.arange(w, dtype=np.float32)[::-1]
            ramp = np.ones((h, 1), np.float32) * np.clip(d / L, 0, 1)[None, :]
            sel = np.zeros((h, w), np.float32); sel[lo_i:hi_i + 1, :] = 1
        sel = cv2.GaussianBlur(sel, (0, 0), 18 * SCALE)
        ramp = ramp * ramp * (3 - 2 * ramp)
        alpha = alpha * (1 - sel * (1 - ramp))
    # take the green bounce off the skin, then a gentle warm grade
    G2 = np.minimum(G, mx + 1)
    # right at the edge the skin still carries a yellow-green rim: warm it
    rim = cv2.GaussianBlur(cv2.dilate(1 - keep, np.ones((7, 7), np.uint8)).astype(np.float32), (0, 0), 2)
    G2 = G2 * (1 - rim) + np.minimum(G2, (R + B) * 0.5 * 1.15) * rim
    out = np.dstack([np.clip(R * 1.04 + 2, 0, 255), np.clip(G2, 0, 255), np.clip(B * 0.92, 0, 255)])
    ys, xs = np.where(alpha > 0.04)
    if len(ys) == 0:
        return None
    p = 8 * SCALE
    y0, y1, x0, x1 = max(ys.min() - p, 0), min(ys.max() + p, h - 1), max(xs.min() - p, 0), min(xs.max() + p, w - 1)
    rgba = np.dstack([out, alpha * 255]).astype(np.uint8)[y0:y1 + 1, x0:x1 + 1]
    im = Image.fromarray(rgba, 'RGBA')
    if max(im.size) > MAX_SIDE:
        im.thumbnail((MAX_SIDE, MAX_SIDE), Image.LANCZOS)
    return im


if __name__=='__main__':
    bad=[]
    for d in sorted(os.listdir(SRC)):
        os.makedirs(f'{DST}/{d}',exist_ok=True)
        for fpath in sorted(glob.glob(f'{SRC}/{d}/*.jpg')):
            im=key(fpath)
            if im is None: bad.append(fpath); continue
            im.save(f'{DST}/{d}/{os.path.basename(fpath)[:-4]}.webp',quality=80,method=4)
    print('bad',bad)
