"""Encode the baked model for streaming. The high detail version is lossless."""
from array import array
from struct import pack, unpack_from
import sys


def motion_pack(folder, step=1, order=None):
    rig, gear, shape = [(folder / name).read_bytes() for name in
                        ('rider.bin', 'gear.bin', 'shape.bin')]
    count, indices, poses = unpack_from('<3I', rig)
    end = 12 + indices * 2
    frames = 2 * poses
    assert len(gear) == count and len(shape) == frames * 3 * count
    assert len(rig) == end + frames * (9 * count + count % 2)
    faces = rig[12:end]
    # The streamed lobby shares long runs of adjacent triangle indices.
    # Encode their differences losslessly. Other packs keep their old layout.
    if order is not None:
        raw = unpack_from('<%dH' % indices, faces)
        faces = pack('<%dH' % indices, *(
            (value - (raw[i-1] if i else 0)) & 65535 for i, value in enumerate(raw)))
    out = bytearray(pack('<4I', count, indices, frames, step) + faces + gear)
    prev = [0] * (3 * count)
    # In the streamed rig, adjacent idle frames share most of their clothing
    # colours and shape offsets. Store the exact byte differences across poses.
    streamed = order is not None
    prior = None
    if order is None:
        order = range(frames)
    assert sorted(order) == list(range(frames))
    for f in order:
        end = 12 + indices * 2 + f * (9 * count + count % 2)
        points = unpack_from('<%dh' % (3 * count), rig, end)
        end += count * 6
        for axis in range(3):
            delta = array('H')
            before = 0
            for j in range(axis, 3 * count, 3):
                value = (points[j] + step // 2) // step
                slope = value - before
                delta.append((slope - prev[j]) & 65535)
                prev[j], before = slope, value
            if sys.byteorder == 'big':
                delta.byteswap()
            planes = delta.tobytes()
            out.extend(planes[::2])
            out.extend(planes[1::2])
        color = rig[end:end+count*3]
        offsets = shape[f*count*3:(f+1)*count*3]
        if step > 1:
            color = bytes(c & 252 for c in color)
            offsets = bytes(o & 254 for o in offsets)
        attributes = color + b"".join(offsets[axis::3] for axis in range(3))
        if streamed and prior is not None:
            out.extend((v - u) & 255 for u, v in zip(prior, attributes))
        else:
            out.extend(attributes)
        prior = attributes
    return bytes(out)
