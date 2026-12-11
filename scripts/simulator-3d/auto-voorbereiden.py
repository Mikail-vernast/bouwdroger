"""
Prepares a downloaded car model for the street (straat.py): one mesh, no interior, simplified,
nose at x = 0 with the body along +x, centred across y, wheels on z = 0, at its real length.
Renders nothing (safe to run on any Mac).

  blender -b -P scripts/simulator-3d/auto-voorbereiden.py -- <in.glb> <out.glb> <lengte_m> <max_vlakken>

The Volvo S90 Recharge from Sketchfab is 3.3 million faces with a full interior; without the
interior 2.1 million. Pass a <max_vlakken> above that: do not simplify a car body. Decimating it
to 150 000 faces (11-12-2026) left the paint with 7% of its faces and threw away the model's
custom normals, so every car on the driveways looked dented and blotchy. Cycles renders the
full mesh fine, and every car on the street shares that one mesh.
"""
import sys

import bpy
from mathutils import Matrix, Vector

src, dst, lengte, max_vlakken = sys.argv[sys.argv.index("--") + 1:][:4]
lengte, max_vlakken = float(lengte), int(max_vlakken)

# Never seen through the dark glass of the street render: gone, faces saved.
INTERIEUR = {"DoorPanelRear", "DoorPanelFront", "Front_Seat", "Rear_Seats", "CenterConsole",
             "Steeringwheel", "Dashboard", "Speedometer", "infotainmentScreen"}
# Where the nose is: the headlights.
KOPLAMP = {"Glass_headlights", "Headlight_Insides", "GlassRunninglight"}

bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=src)
meshes = [o for o in bpy.data.objects if o.type == "MESH"]
bpy.ops.object.select_all(action="DESELECT")
for o in meshes:
    mw = o.matrix_world.copy()
    o.parent = None
    o.matrix_world = mw
    o.select_set(True)
bpy.context.view_layer.objects.active = meshes[0]
bpy.ops.object.join()
auto = bpy.context.view_layer.objects.active
bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
for o in list(bpy.data.objects):
    if o != auto:
        bpy.data.objects.remove(o)
me = auto.data


def basis(m):
    return m.name.split(".")[0] if m else ""


# Interior out.
weg = {i for i, s in enumerate(auto.material_slots) if basis(s.material) in INTERIEUR}
bpy.ops.object.mode_set(mode="EDIT")
bpy.ops.mesh.select_all(action="DESELECT")
bpy.ops.object.mode_set(mode="OBJECT")
for p in me.polygons:
    p.select = p.material_index in weg
bpy.ops.object.mode_set(mode="EDIT")
bpy.ops.mesh.delete(type="FACE")
bpy.ops.object.mode_set(mode="OBJECT")

# Long axis along x, nose (headlights) at the low end, then to its real length.
lo = Vector([min(v.co[i] for v in me.vertices) for i in range(3)])
hi = Vector([max(v.co[i] for v in me.vertices) for i in range(3)])
lang = 0 if hi.x - lo.x >= hi.y - lo.y else 1
kop = {i for i, s in enumerate(auto.material_slots) if basis(s.material) in KOPLAMP}
pts = [p.center for p in me.polygons if p.material_index in kop]
neus = sum(pts, Vector()) / len(pts)
midden = (lo + hi) / 2
naar_voor = neus[lang] > midden[lang]  # nose at the high end of the long axis
draai = Matrix.Identity(4)
if lang == 1:
    draai = Matrix.Rotation(1.5708 if naar_voor else -1.5708, 4, "Z")  # +y to -x, or -y to -x
elif naar_voor:
    draai = Matrix.Rotation(3.14159265, 4, "Z")
me.transform(draai @ Matrix.Translation(-Vector((midden.x, midden.y, lo.z))))
lo = Vector([min(v.co[i] for v in me.vertices) for i in range(3)])
hi = Vector([max(v.co[i] for v in me.vertices) for i in range(3)])
f = lengte / (hi.x - lo.x)
me.transform(Matrix.Scale(f, 4) @ Matrix.Translation(Vector((-lo.x, -(lo.y + hi.y) / 2, -lo.z))))

voor = len(me.polygons)
if voor > max_vlakken:
    d = auto.modifiers.new("decimate", "DECIMATE")
    d.ratio = max_vlakken / voor
    d.use_collapse_triangulate = True
    bpy.ops.object.modifier_apply(modifier=d.name)

lo = Vector([min(v.co[i] for v in me.vertices) for i in range(3)])
hi = Vector([max(v.co[i] for v in me.vertices) for i in range(3)])
kop_pts = [p.center for p in me.polygons if p.material_index in kop]
neus_x = sum((p.x for p in kop_pts), 0.0) / max(1, len(kop_pts))
print(f"AUTO vlakken {voor} -> {len(me.polygons)}  maat {hi - lo}  koplampen op x={neus_x:.2f}")
print("AUTO materialen", sorted({basis(s.material) for s in auto.material_slots}))

bpy.ops.object.select_all(action="SELECT")
# The street script swaps every material for its own, so the textures need not come along.
bpy.ops.export_scene.gltf(filepath=dst, use_selection=True, export_image_format="NONE", export_materials="EXPORT")
print("AUTO KLAAR", dst)
