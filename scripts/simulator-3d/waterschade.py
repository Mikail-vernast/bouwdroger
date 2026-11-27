# De assets voor waterschade in de droogsimulator, in Blender.
#
#   blender -b -P scripts/simulator-3d/waterschade.py -- <uitmap> [--render]
#
# Uitvoer:
#   <uitmap>/pomp.glb          een dompelpomp, zoals we die bij staand water eerst plaatsen
#   <uitmap>/leiding.glb       een koperen stijgleiding tegen de muur, opengescheurd op 1,45 m
#   <uitmap>/pannen.glb        losgewaaide dakpannen, voor het gat in het dak
#   <uitmap>/water-normaal.png een naadloze normal map voor het wateroppervlak (rimpels)
# Daarna naar public/simulator/3d/:
#   cp <uitmap>/pomp.glb <uitmap>/leiding.glb <uitmap>/pannen.glb public/simulator/3d/
#   magick <uitmap>/water-normaal.png -resize 512x512 -depth 8 /tmp/wn.png
#   cwebp -q 90 /tmp/wn.png -o public/simulator/3d/water-normaal.webp
#
# Afspraken met src/components/waterschade3d/:
#   - meter, oorsprong midden onderaan, uitlaat naar boven (Blender +Z = three.js +Y);
#   - "romp" is alles wat stilstaat; "uitlaat" is een leeg punt waar de slang begint;
#   - leiding: oorsprong onderaan tegen de muur, de muur aan Blender +Y (three.js -Z), de kamer
#     aan -Y; "lek" is het lege punt in de scheur waar het water uitspuit.
#
# Waarom de normal map uit de Ocean-modifier komt: die rekent een golfveld dat in x en y
# periodiek is over zijn spatial_size, dus de tegel herhaalt zonder naad. Een ruisveld
# had randen gegeven die in een plas van zes meter om de meter terugkomen.
import bpy, math, os, sys
from mathutils import Vector

argv = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
OUT = argv[0] if argv else '/tmp/waterschade'
RENDER = '--render' in argv
os.makedirs(OUT, exist_ok=True)

_mats = {}


def leeg():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    _mats.clear()


def srgb(h):
    h = h.lstrip('#')
    c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return tuple(x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c)


def mat(naam, kleur, rough=0.5, metal=0.0):
    if naam in _mats:
        return _mats[naam]
    m = bpy.data.materials.new(naam)
    m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*kleur, 1)
    b.inputs['Roughness'].default_value = rough
    b.inputs['Metallic'].default_value = metal
    _mats[naam] = m
    return m


def toewijzen(ob, m):
    ob.data.materials.clear()
    ob.data.materials.append(m)
    return ob


def cilinder(m, r, z0, z1, x=0.0, y=0.0, seg=28, bevel=0.0):
    bpy.ops.mesh.primitive_cylinder_add(vertices=seg, radius=r, depth=z1 - z0, location=(x, y, (z0 + z1) / 2))
    ob = bpy.context.object
    if bevel:
        mod = ob.modifiers.new('bevel', 'BEVEL')
        mod.width = bevel
        mod.segments = 2
        mod.limit_method = 'ANGLE'
        bpy.ops.object.modifier_apply(modifier=mod.name)
    return toewijzen(ob, m)


def buis(m, a, b, r=0.012, seg=12):
    a, b = Vector(a), Vector(b)
    d = b - a
    bpy.ops.mesh.primitive_cylinder_add(vertices=seg, radius=r, depth=d.length, location=(a + b) / 2)
    ob = bpy.context.object
    ob.rotation_mode = 'QUATERNION'
    ob.rotation_quaternion = Vector((0, 0, 1)).rotation_difference(d.normalized())
    bpy.ops.object.transform_apply(rotation=True)
    return toewijzen(ob, m)


def samen(obs, naam):
    bpy.ops.object.select_all(action='DESELECT')
    for o in obs:
        o.select_set(True)
    bpy.context.view_layer.objects.active = obs[0]
    if len(obs) > 1:
        bpy.ops.object.join()
    ob = bpy.context.object
    ob.name = naam
    ob.data.name = naam
    bpy.ops.object.shade_smooth()
    return ob


# ───────────────────────────── dompelpomp ─────────────────────────────
# Een grijze kunststof pomp met een roestvrijstalen mantel, een zuigvoet met sleuven
# onderaan, een draagbeugel en een uitlaat met snelkoppeling bovenaan. Het rode bandje
# is de Vernast-kleur, zoals het logo op de drogers.
def pomp():
    leeg()
    INOX = mat('inox', srgb('#b9bdc0'), 0.28, 0.85)
    GRIJS = mat('kunststof', srgb('#3a3f44'), 0.55)
    ZWART = mat('zwart', srgb('#1b1c1e'), 0.7)
    ROOD = mat('rood', srgb('#c8102e'), 0.4)
    MESSING = mat('koppeling', srgb('#c9a14a'), 0.3, 0.9)
    R = 0.085
    delen = []
    # zuigvoet: een zwarte schijf met verticale sleuven, net boven de vloer op drie pootjes
    delen.append(cilinder(ZWART, R * 1.12, 0.012, 0.05, seg=36, bevel=0.004))
    for i in range(18):
        a = i / 18 * math.tau
        x, y = math.cos(a) * R * 1.13, math.sin(a) * R * 1.13
        delen.append(buis(GRIJS, (x, y, 0.018), (x, y, 0.046), 0.0045, 6))
    for i in range(3):
        a = i / 3 * math.tau + 0.4
        delen.append(cilinder(ZWART, 0.012, 0.0, 0.014, math.cos(a) * R * 0.8, math.sin(a) * R * 0.8, 10))
    # mantel in inox met een licht verbrede kop
    delen.append(cilinder(INOX, R, 0.05, 0.26, seg=40, bevel=0.006))
    delen.append(cilinder(GRIJS, R * 1.04, 0.26, 0.30, seg=40, bevel=0.008))
    delen.append(cilinder(ROOD, R * 1.005, 0.205, 0.222, seg=40))
    # uitlaat: kort bocht naar boven met een messing snelkoppeling
    delen.append(cilinder(GRIJS, 0.022, 0.30, 0.345, x=R * 0.45, seg=18))
    delen.append(cilinder(MESSING, 0.026, 0.345, 0.37, x=R * 0.45, seg=18))
    # draagbeugel: twee staanders en een greep
    for y in (-R * 0.62, R * 0.62):
        delen.append(buis(GRIJS, (-R * 0.35, y, 0.30), (-R * 0.35, y, 0.40), 0.011))
    delen.append(buis(ZWART, (-R * 0.35, -R * 0.62, 0.40), (-R * 0.35, R * 0.62, 0.40), 0.016))
    # stroomkabel met wartel
    delen.append(cilinder(ZWART, 0.012, 0.30, 0.33, x=-R * 0.1, y=-R * 0.55, seg=12))
    samen(delen, 'romp')
    u = bpy.data.objects.new('uitlaat', None)
    u.location = (R * 0.45, 0, 0.37)
    bpy.context.scene.collection.objects.link(u)
    pad = os.path.join(OUT, 'pomp.glb')
    bpy.ops.export_scene.gltf(filepath=pad, export_format='GLB', export_apply=True, export_yup=True,
                              export_materials='EXPORT', export_cameras=False, export_lights=False,
                              export_texcoords=False)
    print('GLB', pad, os.path.getsize(pad))
    if RENDER:
        controle('pomp', 0.7)


def controle(naam, schaal, hoogte=0.0):
    sc = bpy.context.scene
    sc.render.engine = 'CYCLES'
    sc.cycles.samples = 32
    sc.render.resolution_x = sc.render.resolution_y = 480
    w = bpy.data.worlds.new('w'); w.use_nodes = True
    w.node_tree.nodes['Background'].inputs[0].default_value = (0.95, 0.94, 0.92, 1)
    sc.world = w
    cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam'))
    sc.collection.objects.link(cam)
    cam.data.type = 'ORTHO'
    cam.data.ortho_scale = schaal
    cam.location = (1.6, -1.6, 1.5 + hoogte)
    cam.rotation_euler = (math.radians(60), 0, math.radians(45))
    sc.camera = cam
    zon = bpy.data.objects.new('zon', bpy.data.lights.new('zon', 'SUN'))
    zon.data.energy = 3.5
    zon.rotation_euler = (math.radians(45), math.radians(15), math.radians(30))
    sc.collection.objects.link(zon)
    sc.render.filepath = os.path.join(OUT, naam + '.png')
    bpy.ops.render.render(write_still=True)


# ───────────────────────────── normal map van water ─────────────────────────────
# Een Ocean-vlak van 4 × 4 m (periodiek), recht van boven gerenderd met een materiaal dat
# zijn eigen normaal als kleur uitstraalt: (n + 1) / 2, zoals een tangent-space normal map
# van een vlak dat naar boven kijkt. Kleine golfjes (wind 3 m/s), niet de zee.
def water_normaal(px=1024):
    leeg()
    sc = bpy.context.scene
    sc.render.engine = 'CYCLES'
    sc.cycles.samples = 16
    sc.cycles.use_denoising = False
    sc.view_settings.view_transform = 'Standard'
    sc.render.resolution_x = sc.render.resolution_y = px
    sc.render.image_settings.file_format = 'PNG'
    sc.render.image_settings.color_mode = 'RGB'
    sc.render.image_settings.color_depth = '16'
    sc.render.filter_size = 0.8
    S = 4.0
    bpy.ops.mesh.primitive_plane_add(size=S)
    vlak = bpy.context.object
    oc = vlak.modifiers.new('ocean', 'OCEAN')
    oc.geometry_mode = 'GENERATE'
    oc.spatial_size = int(S)
    oc.resolution = 28
    # Drie tegels op een rij en alleen de middelste in beeld: de choppiness schuift de randen
    # van één tegel opzij, en die lieten zwarte spleten in de normal map.
    oc.repeat_x = oc.repeat_y = 3
    oc.wave_scale = 0.05
    oc.wind_velocity = 3.2
    oc.choppiness = 0.9
    oc.wave_alignment = 0.0
    oc.random_seed = 7
    oc.use_normals = True
    bpy.context.view_layer.update()
    ev = vlak.evaluated_get(bpy.context.evaluated_depsgraph_get())
    hoeken = [ev.matrix_world @ Vector(c) for c in ev.bound_box]
    midden = sum(hoeken, Vector()) / 8
    m = bpy.data.materials.new('normaal')
    m.use_nodes = True
    nt = m.node_tree
    for n in list(nt.nodes):
        nt.nodes.remove(n)
    geo = nt.nodes.new('ShaderNodeNewGeometry')
    schaal = nt.nodes.new('ShaderNodeVectorMath'); schaal.operation = 'MULTIPLY_ADD'
    schaal.inputs[1].default_value = (0.5, 0.5, 0.5)
    schaal.inputs[2].default_value = (0.5, 0.5, 0.5)
    emis = nt.nodes.new('ShaderNodeEmission')
    uit = nt.nodes.new('ShaderNodeOutputMaterial')
    nt.links.new(geo.outputs['Normal'], schaal.inputs[0])
    nt.links.new(schaal.outputs[0], emis.inputs['Color'])
    nt.links.new(emis.outputs[0], uit.inputs['Surface'])
    vlak.data.materials.append(m)
    cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam'))
    sc.collection.objects.link(cam)
    cam.data.type = 'ORTHO'
    cam.data.ortho_scale = S
    cam.location = (midden.x, midden.y, 5)
    sc.camera = cam
    sc.render.filepath = os.path.join(OUT, 'water-normaal.png')
    bpy.ops.render.render(write_still=True)
    print('PNG', sc.render.filepath)


# ───────────────────────────── gesprongen leiding ─────────────────────────────
# Een koperen stijgleiding van vloer tot plafond, met beugels in de muur, een T-stuk dat
# onderaan de muur in gaat en een bocht bovenaan. Op 1,45 m is ze opengebarsten: de buis
# is daar opgezwollen en twee lippen koper zijn naar buiten opengekruld, naar de kamer toe.
def leiding():
    leeg()
    KOPER = mat('koper', srgb('#b8733e'), 0.32, 1.0)
    DONKER = mat('koper-oud', srgb('#7c4a26'), 0.45, 1.0)
    BEUGEL = mat('beugel', srgb('#9aa0a4'), 0.4, 0.8)
    SCHEUR = mat('scheur', srgb('#1a0f08'), 0.6, 0.2)
    R, H, LEK = 0.024, 2.6, 1.45
    y0 = -R - 0.02            # as van de buis, iets voor de muur (muur op y = 0)
    delen = []
    delen.append(buis(KOPER, (0, y0, 0.0), (0, y0, LEK - 0.07), R, 20))
    delen.append(buis(KOPER, (0, y0, LEK + 0.07), (0, y0, H - 0.12), R, 20))
    # bocht bovenaan de muur in, T-stuk onderaan
    delen.append(buis(KOPER, (0, y0, H - 0.12), (0, 0.06, H - 0.12), R, 20))
    delen.append(cilinder(DONKER, R * 1.25, H - 0.16, H - 0.08, 0, y0, 20))
    delen.append(cilinder(DONKER, R * 1.3, 0.2, 0.3, 0, y0, 20))
    delen.append(buis(KOPER, (0, y0, 0.25), (0, 0.06, 0.25), R * 0.9, 20))
    # mofjes met soldeerrand
    for z in (0.9, 2.0):
        delen.append(cilinder(DONKER, R * 1.18, z - 0.03, z + 0.03, 0, y0, 20))
    # beugels: een band rond de buis met een plaatje in de muur
    for z in (0.55, 1.15, 1.85, 2.3):
        bpy.ops.mesh.primitive_torus_add(major_radius=R * 1.12, minor_radius=0.005, location=(0, y0, z))
        delen.append(toewijzen(bpy.context.object, BEUGEL))
        delen.append(buis(BEUGEL, (0, y0 + R, z), (0, 0.01, z), 0.006, 8))
        bpy.ops.mesh.primitive_cylinder_add(vertices=16, radius=0.022, depth=0.006, location=(0, 0.004, z), rotation=(math.pi / 2, 0, 0))
        delen.append(toewijzen(bpy.context.object, BEUGEL))
    # de barst: een opgezwollen stuk met een donkere spleet aan de kamerkant
    bpy.ops.mesh.primitive_uv_sphere_add(segments=24, ring_count=12, radius=1, location=(0, y0, LEK))
    bol = bpy.context.object
    bol.scale = (R * 1.35, R * 1.35, 0.1)
    bpy.ops.object.transform_apply(scale=True)
    delen.append(toewijzen(bol, KOPER))
    bpy.ops.mesh.primitive_cube_add(size=1, location=(0, y0 - R * 1.25, LEK))
    sp = bpy.context.object
    sp.scale = (0.012, 0.01, 0.11)
    bpy.ops.object.transform_apply(scale=True)
    delen.append(toewijzen(sp, SCHEUR))
    # twee opengekrulde lippen
    for kant in (-1, 1):
        bpy.ops.mesh.primitive_cube_add(size=1, location=(kant * 0.022, y0 - R * 1.55, LEK))
        lip = bpy.context.object
        lip.scale = (0.03, 0.003, 0.1)
        lip.rotation_euler = (0, 0, kant * math.radians(38))
        bpy.ops.object.transform_apply(scale=True, rotation=True)
        delen.append(toewijzen(lip, KOPER))
    samen(delen, 'romp')
    lek = bpy.data.objects.new('lek', None)
    lek.location = (0, y0 - R * 1.7, LEK)
    bpy.context.scene.collection.objects.link(lek)
    pad = os.path.join(OUT, 'leiding.glb')
    bpy.ops.export_scene.gltf(filepath=pad, export_format='GLB', export_apply=True, export_yup=True,
                              export_materials='EXPORT', export_cameras=False, export_lights=False,
                              export_texcoords=False)
    print('GLB', pad, os.path.getsize(pad))
    if RENDER:
        controle('leiding', 0.7, 1.3)


# ───────────────────────────── losgewaaide dakpannen ─────────────────────────────
# Vier antraciet pannen (licht gebogen, zoals Vlaamse pannen) en twee brokken, los op het
# dak rond het gat: de app legt ze op de helling. Oorsprong in het midden van het gat.
def pannen():
    leeg()
    PAN = mat('pan', srgb('#3d4044'), 0.55)
    BROK = mat('brok', srgb('#2c2e31'), 0.7)
    LAT = mat('lat', srgb('#8a6a48'), 0.8)
    delen = []
    plekken = [(-0.42, 0.18, 25), (0.38, -0.05, -40), (0.05, 0.52, 70), (-0.2, -0.48, -15)]
    for i, (x, y, rot) in enumerate(plekken):
        # een pan: een dunne plaat, over haar lengte licht gebogen (golf van een Vlaamse pan)
        bpy.ops.mesh.primitive_grid_add(x_subdivisions=8, y_subdivisions=2, size=1)
        c = bpy.context.object
        for v in c.data.vertices:
            v.co.x *= 0.26
            v.co.y *= 0.42
            v.co.z = 0.035 * math.cos(v.co.x / 0.26 * math.pi * 2)
        mod = c.modifiers.new('dik', 'SOLIDIFY'); mod.thickness = 0.02
        bpy.ops.object.modifier_apply(modifier=mod.name)
        c.location = (x, y, 0.04 + 0.05 * (i % 2))
        c.rotation_euler = (math.radians(8 * (i - 1.5)), math.radians(12 * ((i % 3) - 1)), math.radians(rot))
        bpy.ops.object.transform_apply(scale=True, rotation=True, location=True)
        delen.append(toewijzen(c, PAN))
    for x, y in ((0.2, 0.28), (-0.05, -0.2)):
        bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1, radius=0.06, location=(x, y, 0.03))
        delen.append(toewijzen(bpy.context.object, BROK))
    # blootliggende panlatten in het gat
    for y in (-0.16, 0.16):
        delen.append(buis(LAT, (-0.32, y, -0.05), (0.32, y, -0.05), 0.02, 4))
    samen(delen, 'romp')
    pad = os.path.join(OUT, 'pannen.glb')
    bpy.ops.export_scene.gltf(filepath=pad, export_format='GLB', export_apply=True, export_yup=True,
                              export_materials='EXPORT', export_cameras=False, export_lights=False,
                              export_texcoords=False)
    print('GLB', pad, os.path.getsize(pad))
    if RENDER:
        controle('pannen', 1.6)


pomp()
leiding()
pannen()
water_normaal()
