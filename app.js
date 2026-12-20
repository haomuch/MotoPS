// 曲轴初级传动系紧凑设计模数 m = 0.095 (实车等效模数约 2.62mm)
const M_GEAR = 0.095;
// 副轴汇总系高紧凑模数 m_sum = 0.08 (实车等效模数约 2.21mm，外齿圈、副轴汇总大齿轮、MG2小齿轮)
const M_SUM_GEAR = 0.08;
// 行星排内部专用高紧凑模数 m_int = 0.078 (实车等效模数约 2.15mm，保证齿圈拥有坚固的径向环壁厚度与高重合度)
const M_PLANET_INT = 0.078;

// 齿数定义
const Z_ICE = 48;         // 曲轴主动齿轮 48T
const Z_CARRIER_IN = 69;  // 行星架输入大齿轮 69T (初级减速比 1.4375)
const I_ICE_C = Z_CARRIER_IN / Z_ICE; // 69 / 48 = 1.4375

const Z_SUN = 18;         // 太阳轮 18T (内部模数 0.078)
const Z_PLANET = 15;      // 3个行星轮 15T (内部模数 0.078)
const Z_RING_INT = 48;    // 齿圈内齿 48T (内部模数 0.078)
const Z_RING_EXT = 60;    // 齿圈外齿 60T (外部模数 0.08)
const K_PLANETARY = Z_RING_INT / Z_SUN; // 48 / 18 = 2.66667

const Z_SUM_GEAR = 81;    // 副轴汇总大齿轮 81T (增大增强扭矩容量)
const Z_MG2_PINION = 27;  // MG2 驱动小齿轮 27T
const I_MG2 = Z_SUM_GEAR / Z_MG2_PINION; // 81 / 27 = 3.00000
const I_R_TO_SUM = Z_SUM_GEAR / Z_RING_EXT; // 81 / 60 = 1.35000

const Z_FRONT_SPROCKET = 15; // 终传小链轮 15T
const Z_REAR_SPROCKET = 48;  // 后轮大链盘 48T
const I_CHAIN = Z_REAR_SPROCKET / Z_FRONT_SPROCKET; // 48 / 15 = 3.20000

// 各齿轮节圆分度圆半径 (R = m * Z / 2)
const R_ICE = (M_GEAR * Z_ICE) / 2;               // 2.28 (实车 62.9mm，略微缩减)
const R_CARRIER_IN = (M_GEAR * Z_CARRIER_IN) / 2; // 3.2775 (实车 90.5mm，略微缩减)
// 曲轴初级传动系齿轮轴向啮合基准面 (外移至 Z = 4.25，完美匹配加宽后的大缸径短行程曲轴箱与主轴承座)
const Z_PRIMARY_GEAR = 4.25;
// 两个贯穿全场景的轴向啮合基准面：行星排/太阳轮/齿圈/副轴大齿轮/MG2 小齿轮共面，终传链条与前后链轮共面
const PLANETARY_PLANE_Z = 2.4;
const CHAIN_PLANE_Z = 4.2;
// 行星排内部基于 m_int = 0.078 严格同心: R_sun(0.702) + 2*R_planet(0.585) = R_ring_int(1.872)
const R_SUN = (M_PLANET_INT * Z_SUN) / 2;         // 0.702 (实车 19.4mm)
const R_PLANET = (M_PLANET_INT * Z_PLANET) / 2;   // 0.585 (实车 16.2mm)
const R_RING_INT = (M_PLANET_INT * Z_RING_INT) / 2; // 1.872 (实车 51.7mm)
// 外齿圈(60T)、副轴汇总大齿轮(81T)及MG2小齿轮(27T)基于轻量模数 m_sum = 0.08
const R_RING_EXT = (M_SUM_GEAR * Z_RING_EXT) / 2;     // 2.40 (实车 66.2mm，彻底消除曲轴箱干涉)
const R_SUM = (M_SUM_GEAR * Z_SUM_GEAR) / 2;          // 3.24 (实车 89.4mm)
const R_MG2 = (M_SUM_GEAR * Z_MG2_PINION) / 2;        // 1.08 (实车 29.8mm)
const R_FRONT_SPROCKET = 1.375;                     // 15T 小链轮有效分度半径 (实车 38.0mm)
// 后轮大链盘与小链轮保持同一模数与齿距，节圆半径按齿数等比放大 (1.375 × 48/15 = 4.4)，
// 从而 ω_sum·R_front ≡ ω_wheel·R_rear，链条与前后链轮的线速度严格无滑移绑定
const R_REAR_SPROCKET = (R_FRONT_SPROCKET * Z_REAR_SPROCKET) / Z_FRONT_SPROCKET;
const CHAIN_PITCH = (Math.PI * 2 * R_FRONT_SPROCKET) / Z_FRONT_SPROCKET; // 节距 (约 0.57595865)
const NUM_CHAIN_LINKS = 120; // 标准整节数 (120 节)
const CHAIN_TARGET_LEN = NUM_CHAIN_LINKS * CHAIN_PITCH; // 链条理论闭环总长

// 场景单位 → 毫米换算基准：以标准 520 滚子链节距 15.875mm 锚定 (CHAIN_PITCH ≈ 0.57596 场景单位)
const UNIT_MM = 15.875 / CHAIN_PITCH; // ≈ 27.56 mm / 场景单位

// 整车尺寸唯一基准：轮胎外半径、后轮轴心高度与地面切线均由这里派生，
// 改胎径时只需改 TIRE_OUTER_RADIUS，滚周换速、胎冠剖面与地面高度会自动跟随
const TIRE_OUTER_RADIUS = 11.30;                   // 160/60-R17 胎冠外半径 (与后轮 LatheGeometry 剖面最高点一致)
const WHEEL_AXLE_Y = 3.0;                          // 后轮轴心高度
const GROUND_Y = WHEEL_AXLE_Y - TIRE_OUTER_RADIUS; // 地面切线高度 ≈ -8.30
// 轮胎滚动周长由胎冠外半径解析求得，保证「滑块车速 ↔ 后轮视觉转速」与 3D 胎径严格自洽
const C_WHEEL = 2 * Math.PI * TIRE_OUTER_RADIUS * UNIT_MM / 1000; // ≈ 1.957 m

// 双轮外公切线链条包络的唯一解析式：中心距求解与逐帧渲染几何共用，避免两套公式各自演化后漂移
// 返回上下切线长度、前后轮包角与闭环总长（alpha 为切线法线相对连心线的偏移角）
function chainEnvelope(r1, r2, distance) {
  const alpha = Math.asin(Math.max(-1, Math.min(1, (r2 - r1) / distance)));
  const tangent = Math.sqrt(Math.max(0, distance * distance - (r2 - r1) * (r2 - r1)));
  const arcFront = r1 * (Math.PI - 2 * alpha);
  const arcRear = r2 * (Math.PI + 2 * alpha);
  return { alpha, tangent, arcFront, arcRear, totalLen: tangent * 2 + arcFront + arcRear };
}

// 解析求解使包络总长严格等于 NUM_CHAIN_LINKS * CHAIN_PITCH 的中心距 (真车后轮链条张紧点)
function solveExactChainCenterDistance(r1, r2, targetLen) {
  let low = 15, high = 40;
  for (let i = 0; i < 60; i++) {
    const mid = (low + high) / 2;
    if (chainEnvelope(r1, r2, mid).totalLen < targetLen) low = mid; else high = mid;
  }
  return (low + high) / 2;
}

// 几何中心距分解的开方保护：调整上方几何常量若致使被开方数为负，
// 夹紧到 0 并告警，避免静默产出 NaN 导致整个总成从场景中消失
function safeSqrt(value, context) {
  if (value < 0) {
    console.warn(`[MotoPS] 几何常量矛盾: ${context} 被开方数为负 (${value.toFixed(4)})，已夹紧至 0`);
    return 0;
  }
  return Math.sqrt(value);
}

// 发动机气缸前倾角 (25°，双缸 DOHC 跑车典型前倾布局)
const ICE_TILT = 25 * (Math.PI / 180);

// 轴系中心坐标常量 (以副轴前链轮轴心作为 X=0 坐标原点，居中平衡整车 3D 展示)
const POS_SUM_X = 0;

// 1. 摩托车实际悬挂设计需求：前后链轮轴心连线相对于水平地面呈现 5° 倾斜角 (适度防下蹲 anti-squat 悬挂几何)
const CHAIN_INCLINE_ANGLE = 5 * (Math.PI / 180); // 5° 倾角
// 后轮轴高度（基于 160/60-R17 轮辋胎径与地面接触切线基准 Y=WHEEL_AXLE_Y）
const DIST_CHAIN_EXACT = solveExactChainCenterDistance(R_FRONT_SPROCKET, R_REAR_SPROCKET, CHAIN_TARGET_LEN);
const POS_REAR_WHEEL_Y = WHEEL_AXLE_Y;
// 副轴高度略微抬高，满足前后链轮轴心连线呈现 5° 倾角：
const POS_SUM_Y = POS_REAR_WHEEL_Y + DIST_CHAIN_EXACT * Math.sin(CHAIN_INCLINE_ANGLE);

// MG1 轴 / 行星排主轴高度基准 (保持低重心基准 Y=2.75)
const POS_PSD_Y = 2.75;
// 齿圈外齿 (60T) 与 副轴汇总大齿轮 (81T) 啮合中心距严格闭环
const DIST_SUM = R_RING_EXT + R_SUM; // 2.40 + 3.24 = 5.64
const DY_SUM = POS_SUM_Y - POS_PSD_Y;
const DX_SUM = safeSqrt(DIST_SUM * DIST_SUM - DY_SUM * DY_SUM, 'DX_SUM');
// 副轴为 X=0 原点，MG1 轴 / 行星排位于副轴前方 (-X 方向)
const POS_PSD_X = POS_SUM_X - DX_SUM;

// 2. 发动机曲轴与行星架输入齿轮啮合位置略微向前调整，
// 使得两者啮合点与 MG1 轴的连线方向与发动机气缸中心纵向直线平行 (同向倾角 25°，方向角 115°)
const DIST_ICE = R_ICE + R_CARRIER_IN; // 2.28 + 3.28 = 5.56
const POS_ICE_X = POS_PSD_X - Math.sin(ICE_TILT) * DIST_ICE;
const POS_ICE_Y = POS_PSD_Y + Math.cos(ICE_TILT) * DIST_ICE;

// 3. MG2 驱动齿轮 (27T) 与 副轴大齿轮 (81T) 中心距
// 略微向前调整 MG2 布局：合理收紧 MG1 与 MG2 电机间隙，同时与发动机曲轴箱保持充裕安全净空 (>24mm)
const DIST_MG2 = R_MG2 + R_SUM; // 1.08 + 3.24 = 4.32
const DX_MG2_REL = -1.25; // 向前偏置收紧两电机间距
const DY_MG2_REL = safeSqrt(DIST_MG2 * DIST_MG2 - DX_MG2_REL * DX_MG2_REL, 'DY_MG2_REL');
const POS_MG2_X = POS_SUM_X + DX_MG2_REL;
const POS_MG2_Y = POS_SUM_Y + DY_MG2_REL;

// 后轮轴位置（严格根据 120 节链条张紧计算自动对齐，保证总周长等于 120 * CHAIN_PITCH）
const DY_CHAIN = POS_REAR_WHEEL_Y - POS_SUM_Y;
const POS_REAR_WHEEL_X = POS_SUM_X + safeSqrt(DIST_CHAIN_EXACT * DIST_CHAIN_EXACT - DY_CHAIN * DY_CHAIN, 'POS_REAR_WHEEL_X');

// 运行动态变量 (默认设定为 100km/h 巡航与 4000rpm 发动机工况)
let currentSpeed = 100; // km/h
let currentIceRpm = 4000; // rpm
let isExploded = false;
let explodeFactor = 0;

// 累加绝对转角
const angles = {
  wheel: 0,
  sumShaft: 0,
  mg2: 0,
  ring: 0,
  carrier: 0,
  ice: 0,
  sun: 0,
  planetRel: 0
};

// 初始咬合静态相位偏置
const initialPhase = {
  ice: 0,
  carrier: 0,
  sun: 0,
  ring: 0,
  sumShaft: 0,
  mg2: 0,
  rearSprocket: 0,
  planets: [0, 0, 0]
};

function calculateKinematics(speedKmh, iceRpm) {
  const wheelRpm = (speedKmh * 1000) / (60 * C_WHEEL);
  const sumShaftRpm = wheelRpm * I_CHAIN;
  const mg2Rpm = sumShaftRpm * I_MG2;
  const ringRpm = sumShaftRpm * I_R_TO_SUM;
  const carrierRpm = iceRpm / I_ICE_C;
  const mg1Rpm = (1 + K_PLANETARY) * carrierRpm - K_PLANETARY * ringRpm;

  return { wheelRpm, sumShaftRpm, mg2Rpm, ringRpm, carrierRpm, mg1Rpm };
}

// 梯形近似齿廓的统一描迹：0~0.24 齿根→齿顶，0.24~0.44 齿顶段，0.44~0.68 齿顶→齿根，其余为齿槽
// 外齿 (rRoot < rTip) 与内齿 (rRoot > rTip) 共用同一段代码，仅半径传入顺序不同；
// 齿顶中心固定落在 0.34*step、齿槽中心落在 0.84*step —— 全工程相位对齐均以此为准
function traceTrapezoidTeeth(path, teeth, rootRadius, tipRadius) {
  const step = (Math.PI * 2) / teeth;
  for (let i = 0; i < teeth; i++) {
    const a0 = i * step;
    const a1 = a0 + step * 0.24;
    const a2 = a0 + step * 0.44;
    const a3 = a0 + step * 0.68;

    const p0x = Math.cos(a0) * rootRadius;
    const p0y = Math.sin(a0) * rootRadius;
    const p1x = Math.cos(a1) * tipRadius;
    const p1y = Math.sin(a1) * tipRadius;
    const p2x = Math.cos(a2) * tipRadius;
    const p2y = Math.sin(a2) * tipRadius;
    const p3x = Math.cos(a3) * rootRadius;
    const p3y = Math.sin(a3) * rootRadius;

    if (i === 0) path.moveTo(p0x, p0y);
    else path.lineTo(p0x, p0y);
    path.lineTo(p1x, p1y);
    path.lineTo(p2x, p2y);
    path.lineTo(p3x, p3y);
  }
  path.closePath();
  return path;
}

// 外齿盘形轮廓 (齿顶向外凸出)
function buildExternalGearShape(teeth, pitchRadius, addendumCoef = 1.0) {
  const m = (2 * pitchRadius) / teeth;
  return traceTrapezoidTeeth(
    new THREE.Shape(),
    teeth,
    Math.max(0.1, pitchRadius - 1.2 * m),
    pitchRadius + addendumCoef * m
  );
}

// 内齿圈孔轮廓 (齿顶向内深入，故齿根半径大于齿顶半径，环壁保留充裕厚度)
function buildInternalGearPath(teeth, pitchRadius, addendumCoef = 1.0) {
  const m = (2 * pitchRadius) / teeth;
  return traceTrapezoidTeeth(
    new THREE.Path(),
    teeth,
    pitchRadius + 1.2 * m,
    pitchRadius - addendumCoef * m
  );
}

// 精确外齿齿轮几何体 (保持完整实心盘面机械质感，支持多组同色系高协调度旋转定位 Marker)
function createExternalGearMesh(teeth, pitchRadius, thickness, material, isHollow, innerRadius, addMarker = false, markerRadius = 0.20, markerDist = 0, markerColor = null, numMarkers = 3, addendumCoef = 1.0) {
  const shape = buildExternalGearShape(teeth, pitchRadius, addendumCoef);

  // 中心大孔 (仅在轴穿孔时镂空)
  if (isHollow && innerRadius > 0) {
    const hole = new THREE.Path();
    hole.absarc(0, 0, innerRadius, 0, Math.PI * 2, true);
    shape.holes.push(hole);
  }

  const extrudeSettings = {
    depth: thickness,
    bevelEnabled: true,
    // 倒角分段 2→1：仍保留齿端倒角高光，但侧壁环数减半，齿轮三角面下降约 35%
    bevelSegments: 1,
    steps: 1,
    bevelSize: 0.02,
    bevelThickness: 0.02
  };

  const geometry = new THREE.ExtrudeGeometry(shape, extrudeSettings);
  geometry.center();
  const mesh = new THREE.Mesh(geometry, material);
  mesh.castShadow = true;
  mesh.receiveShadow = true;

  // 添加工业正时/旋转定位 Marker 阵列 (多个点环向均布，颜色与齿轮同色系且保持清晰明暗/光泽区分度)
  if (addMarker && markerDist > 0) {
    let actualColor;
    if (markerColor !== null && markerColor !== undefined) {
      actualColor = new THREE.Color(markerColor);
    } else if (material && material.color) {
      actualColor = material.color.clone();
      const hsl = {};
      actualColor.getHSL(hsl);
      if (hsl.l > 0.55) {
        // 浅色金属（如银白铝、亮钢）：取同色系深钛钢/暗铬色 (保持金属感且高反差)
        hsl.l = Math.max(0.26, hsl.l - 0.42);
        hsl.s = Math.min(0.20, hsl.s * 0.7);
      } else {
        // 深色/中色金属（如阳极氧化蓝）：取同色系亮色阳极金属色
        hsl.l = Math.min(0.80, hsl.l + 0.32);
        hsl.s = Math.min(0.90, hsl.s * 1.1);
      }
      actualColor.setHSL(hsl.h, hsl.s, hsl.l);
    } else {
      actualColor = new THREE.Color(0x64748b);
    }

    const mMat = new THREE.MeshStandardMaterial({
      color: actualColor,
      metalness: 0.92,
      roughness: 0.18,
      emissive: actualColor,
      emissiveIntensity: 0.06 // 极微弱自发光，维持真实金属质感同时防止在背光暗影处死黑
    });

    const mGeo = new THREE.CylinderGeometry(markerRadius, markerRadius, 0.10, 10);
    mGeo.rotateX(Math.PI / 2);

    const count = Math.max(1, numMarkers || 3);
    for (let k = 0; k < count; k++) {
      const ang = (k * Math.PI * 2) / count;
      const mx = Math.cos(ang) * markerDist;
      const my = Math.sin(ang) * markerDist;

      // 正面 Marker 销柱
      const markerF = new THREE.Mesh(mGeo, mMat);
      markerF.position.set(mx, my, thickness / 2 + 0.03);
      mesh.add(markerF);

      // 背面对应 Marker 销柱
      const markerB = new THREE.Mesh(mGeo, mMat);
      markerB.position.set(mx, my, -thickness / 2 - 0.03);
      mesh.add(markerB);
    }
  }

  return mesh;
}

// 制作内外双齿齿圈：外有 60 个外齿(m_sum=0.08)，内有 48 个内齿(m_int=0.078)，环壁兼具紧凑轻量与高抗扭刚度
function createDualGearedRingMesh(intTeeth, intPitchRadius, extTeeth, extPitchRadius, thickness, material, addendumCoef = 1.0) {
  // 1. 外齿轮廓（外向凸出）
  const shape = buildExternalGearShape(extTeeth, extPitchRadius, addendumCoef);

  // 2. 内齿轮廓（内孔路径，齿顶向内深入，具有充裕的环形实体壁厚）
  shape.holes.push(buildInternalGearPath(intTeeth, intPitchRadius, addendumCoef));

  const extrudeSettings = {
    depth: thickness,
    bevelEnabled: true,
    // 倒角分段 2→1：仍保留齿端倒角高光，但侧壁环数减半，齿轮三角面下降约 35%
    bevelSegments: 1,
    steps: 1,
    bevelSize: 0.02,
    bevelThickness: 0.02
  };

  const geometry = new THREE.ExtrudeGeometry(shape, extrudeSettings);
  geometry.center();
  const mesh = new THREE.Mesh(geometry, material);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

// 后轮真实通风打孔刹车盘
function createBrakeDiscMesh(radius, thickness) {
  const discShape = new THREE.Shape();
  discShape.absarc(0, 0, radius, 0, Math.PI * 2, false);

  const centerHole = new THREE.Path();
  centerHole.absarc(0, 0, radius * 0.48, 0, Math.PI * 2, true);
  discShape.holes.push(centerHole);

  const numRings = 2;
  const holesPerRing = 12;
  for (let r = 0; r < numRings; r++) {
    const ventRadius = radius * (0.64 + r * 0.18);
    const holeR = 0.18;
    const angOffset = (r * Math.PI) / holesPerRing;
    for (let h = 0; h < holesPerRing; h++) {
      const ang = (h * Math.PI * 2) / holesPerRing + angOffset;
      const hx = Math.cos(ang) * ventRadius;
      const hy = Math.sin(ang) * ventRadius;
      const ventHole = new THREE.Path();
      ventHole.absarc(hx, hy, holeR, 0, Math.PI * 2, true);
      discShape.holes.push(ventHole);
    }
  }

  const extrudeSettings = {
    depth: thickness,
    bevelEnabled: true,
    bevelSegments: 1,
    steps: 1,
    bevelSize: 0.02,
    bevelThickness: 0.02
  };

  const geometry = new THREE.ExtrudeGeometry(discShape, extrudeSettings);
  geometry.center();
  const brakeMat = new THREE.MeshStandardMaterial({
    color: 0x94a3b8,
    metalness: 0.95,
    roughness: 0.28
  });
  return new THREE.Mesh(geometry, brakeMat);
}

// 制作 48T 摩托车轻量化竞技大链盘 (赛车级六窗圆角轻量化镂空、6组法兰螺栓安装孔、辐条二级减重孔与双色阶梯盘面)
function createLightweightRearSprocketMesh(teeth, pitchRadius, thickness, sprocketMat, steelMat, machinedMat) {
  const shape = buildExternalGearShape(teeth, pitchRadius, 1.0);

  // 1. 中心大安装定位孔 (R = 1.55)
  const centerHole = new THREE.Path();
  centerHole.absarc(0, 0, 1.55, 0, Math.PI * 2, true);
  shape.holes.push(centerHole);

  // 2. 6 组法兰固定螺栓孔 (分布于 PCD R = 2.22)
  const numBolts = 6;
  const rBoltPCD = 2.22;
  const rBoltHole = 0.17;
  for (let b = 0; b < numBolts; b++) {
    const ang = (b * Math.PI * 2) / numBolts;
    const bx = Math.cos(ang) * rBoltPCD;
    const by = Math.sin(ang) * rBoltPCD;
    const bHole = new THREE.Path();
    bHole.absarc(bx, by, rBoltHole, 0, Math.PI * 2, true);
    shape.holes.push(bHole);
  }

  // 3. 6 组赛道级平滑圆角轻量化镂空窗 (分布于 R = 2.62 ~ 3.65 之间)
  const rIn = 2.62;
  const rOut = 3.65;
  const cornerR = 0.12;
  for (let w = 0; w < numBolts; w++) {
    const centerAng = (w + 0.5) * (Math.PI * 2 / numBolts);
    const halfSpan = (Math.PI * 2 / numBolts) * 0.33;
    const a0 = centerAng - halfSpan;
    const a1 = centerAng + halfSpan;

    const dAngIn = cornerR / rIn;
    const dAngOut = cornerR / rOut;

    const p0 = { x: Math.cos(a0 + dAngOut) * rOut, y: Math.sin(a0 + dAngOut) * rOut };
    const p1 = { x: Math.cos(a1 - dAngOut) * rOut, y: Math.sin(a1 - dAngOut) * rOut };
    const cornerOut1 = { x: Math.cos(a1) * rOut, y: Math.sin(a1) * rOut };
    const p2 = { x: Math.cos(a1) * (rOut - cornerR), y: Math.sin(a1) * (rOut - cornerR) };

    const p3 = { x: Math.cos(a1) * (rIn + cornerR), y: Math.sin(a1) * (rIn + cornerR) };
    const cornerIn1 = { x: Math.cos(a1) * rIn, y: Math.sin(a1) * rIn };
    const p4 = { x: Math.cos(a1 - dAngIn) * rIn, y: Math.sin(a1 - dAngIn) * rIn };

    const p5 = { x: Math.cos(a0 + dAngIn) * rIn, y: Math.sin(a0 + dAngIn) * rIn };
    const cornerIn0 = { x: Math.cos(a0) * rIn, y: Math.sin(a0) * rIn };
    const p6 = { x: Math.cos(a0) * (rIn + cornerR), y: Math.sin(a0) * (rIn + cornerR) };

    const p7 = { x: Math.cos(a0) * (rOut - cornerR), y: Math.sin(a0) * (rOut - cornerR) };
    const cornerOut0 = { x: Math.cos(a0) * rOut, y: Math.sin(a0) * rOut };

    const winPath = new THREE.Path();
    winPath.moveTo(p0.x, p0.y);
    winPath.absarc(0, 0, rOut, a0 + dAngOut, a1 - dAngOut, false);
    winPath.quadraticCurveTo(cornerOut1.x, cornerOut1.y, p2.x, p2.y);
    winPath.lineTo(p3.x, p3.y);
    winPath.quadraticCurveTo(cornerIn1.x, cornerIn1.y, p4.x, p4.y);
    winPath.absarc(0, 0, rIn, a1 - dAngIn, a0 + dAngIn, true);
    winPath.quadraticCurveTo(cornerIn0.x, cornerIn0.y, p6.x, p6.y);
    winPath.lineTo(p7.x, p7.y);
    winPath.quadraticCurveTo(cornerOut0.x, cornerOut0.y, p0.x, p0.y);
    shape.holes.push(winPath);
  }

  // 4. 6 组轮辐二级减重圆孔 (与螺栓同向分布在辐条中心，R = 3.15)
  const rSpokeHolePCD = 3.15;
  const rSpokeHole = 0.16;
  for (let s = 0; s < numBolts; s++) {
    const ang = (s * Math.PI * 2) / numBolts;
    const sx = Math.cos(ang) * rSpokeHolePCD;
    const sy = Math.sin(ang) * rSpokeHolePCD;
    const sHole = new THREE.Path();
    sHole.absarc(sx, sy, rSpokeHole, 0, Math.PI * 2, true);
    shape.holes.push(sHole);
  }

  const extrudeSettings = {
    depth: thickness,
    bevelEnabled: true,
    bevelSegments: 1,
    steps: 1,
    bevelSize: 0.015,
    bevelThickness: 0.015
  };
  const geometry = new THREE.ExtrudeGeometry(shape, extrudeSettings);
  geometry.center();
  const mesh = new THREE.Mesh(geometry, sprocketMat);
  mesh.castShadow = true;
  mesh.receiveShadow = true;

  // 齿圈内侧精车轻量化环形下沉台阶 (外侧面 +Z，双色竞技质感)
  const stepRingGeo = new THREE.CylinderGeometry(3.82, 3.82, 0.04, 48, 1, true);
  stepRingGeo.rotateX(Math.PI / 2);
  const stepRing = new THREE.Mesh(stepRingGeo, machinedMat);
  stepRing.position.set(0, 0, thickness / 2 + 0.01);
  mesh.add(stepRing);

  // 6 组高强度链轮紧固螺栓与带凸缘防松六角螺母 (同轴刚性锁紧在链盘上)
  const boltStudGeo = new THREE.CylinderGeometry(0.15, 0.15, 0.52, 8);
  boltStudGeo.rotateX(Math.PI / 2);
  const boltWasherGeo = new THREE.CylinderGeometry(0.32, 0.32, 0.04, 8);
  boltWasherGeo.rotateX(Math.PI / 2);
  const boltNutGeo = new THREE.CylinderGeometry(0.26, 0.26, 0.14, 6);
  boltNutGeo.rotateX(Math.PI / 2);
  const boltTipGeo = new THREE.CylinderGeometry(0.14, 0.14, 0.08, 8);
  boltTipGeo.rotateX(Math.PI / 2);
  const boltHeadGeo = new THREE.CylinderGeometry(0.30, 0.30, 0.06, 8);
  boltHeadGeo.rotateX(Math.PI / 2);

  for (let b = 0; b < numBolts; b++) {
    const ang = (b * Math.PI * 2) / numBolts;
    const bx = Math.cos(ang) * rBoltPCD;
    const by = Math.sin(ang) * rBoltPCD;

    // 螺柱贯穿体 (Z 轴相对链盘中心)
    const stud = new THREE.Mesh(boltStudGeo, steelMat);
    stud.position.set(bx, by, 0.04);
    mesh.add(stud);

    // 外侧垫圈 (+Z)
    const washer = new THREE.Mesh(boltWasherGeo, steelMat);
    washer.position.set(bx, by, thickness / 2 + 0.03);
    mesh.add(washer);

    // 外侧防松六角螺母 (+Z)
    const nut = new THREE.Mesh(boltNutGeo, steelMat);
    nut.position.set(bx, by, thickness / 2 + 0.10);
    nut.rotation.z = ang;
    mesh.add(nut);

    // 外露螺柱尖端 (+Z)
    const tip = new THREE.Mesh(boltTipGeo, steelMat);
    tip.position.set(bx, by, thickness / 2 + 0.19);
    mesh.add(tip);

    // 内侧固定螺栓头 (-Z，贴合在法兰盘背面)
    const head = new THREE.Mesh(boltHeadGeo, steelMat);
    head.position.set(bx, by, -thickness / 2 - 0.26);
    mesh.add(head);
  }

  return mesh;
}

// 程序化生成 160/60-R17 真实超级跑车真空胎贴图 (18 组交错流线型刀锋破水主槽、胎肩副槽、胎冠引流槽与立体倒角凹凸质感)
function createTireTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 2048;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');

  // 1. 真实高级哑光橡胶深灰底色 (略带细腻质感，非死黑)
  ctx.fillStyle = '#1c2128';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // 2. 胎侧规格细刻线与防擦保护肋 (两侧 Y=55~85 和 Y=939~969)
  ctx.lineWidth = 2;
  const sideLines = [55, 70, 85, 939, 954, 969];
  sideLines.forEach(sy => {
    ctx.strokeStyle = '#0f1216';
    ctx.beginPath();
    ctx.moveTo(0, sy);
    ctx.lineTo(canvas.width, sy);
    ctx.stroke();

    ctx.strokeStyle = '#2d343e';
    ctx.beginPath();
    ctx.moveTo(0, sy + 1);
    ctx.lineTo(canvas.width, sy + 1);
    ctx.stroke();
  });

  // 3. 真实超级跑车半热熔 18 组纯净人字交错流线型刀锋破水主槽与副槽 (倍耐力经典交错设计，零杂线回勾)
  const numUnits = 18;
  const stepX = canvas.width / numUnits;
  const midY = canvas.height / 2.0; // 512 (胎冠对称中心)

  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  for (let i = -2; i <= numUnits + 2; i++) {
    const baseX = i * stepX;

    // --- 1. 右侧大曲率流线型刀锋主槽 (自 midY - 26 平滑起笔，向外斜掠至胎肩 Y=187) ---
    const drawGrooveA = (width, color) => {
      ctx.lineWidth = width;
      ctx.strokeStyle = color;
      ctx.beginPath();
      ctx.moveTo(baseX + 12, midY - 26);
      ctx.bezierCurveTo(baseX + 42, midY - 95, baseX + 78, midY - 205, baseX + 120, midY - 325);
      ctx.stroke();
    };
    drawGrooveA(18, '#323a47');
    drawGrooveA(12, '#000000');

    // 右侧胎肩流线伴随副槽
    const drawSecA = (width, color) => {
      ctx.lineWidth = width;
      ctx.strokeStyle = color;
      ctx.beginPath();
      ctx.moveTo(baseX + 68, midY - 165);
      ctx.quadraticCurveTo(baseX + 96, midY - 245, baseX + 130, midY - 340);
      ctx.stroke();
    };
    drawSecA(13, '#2d3542');
    drawSecA(8, '#000000');

    // --- 2. 左侧大曲率流线型刀锋主槽 (沿圆周方向错开半个相位 stepX*0.5，自 midY + 26 平滑起笔，向外掠至胎肩 Y=837) ---
    const bxB = baseX + stepX * 0.5;
    const drawGrooveB = (width, color) => {
      ctx.lineWidth = width;
      ctx.strokeStyle = color;
      ctx.beginPath();
      ctx.moveTo(bxB + 12, midY + 26);
      ctx.bezierCurveTo(bxB + 42, midY + 95, bxB + 78, midY + 205, bxB + 120, midY + 325);
      ctx.stroke();
    };
    drawGrooveB(18, '#323a47');
    drawGrooveB(12, '#000000');

    // 左侧胎肩流线伴随副槽 (同样错开半周期)
    const drawSecB = (width, color) => {
      ctx.lineWidth = width;
      ctx.strokeStyle = color;
      ctx.beginPath();
      ctx.moveTo(bxB + 68, midY + 165);
      ctx.quadraticCurveTo(bxB + 96, midY + 245, baseX + 130 + stepX * 0.5, midY + 340);
      ctx.stroke();
    };
    drawSecB(13, '#2d3542');
    drawSecB(8, '#000000');
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.anisotropy = 8;
  return tex;
}

// 共享链条基础几何体单例
let sharedChainPlateGeo = null;
let sharedChainRollerGeo = null;
let sharedChainPinOuterGeo = null;

function getChainGeometries() {
  if (sharedChainPlateGeo && sharedChainRollerGeo && sharedChainPinOuterGeo) return;
  // 低配初始档位使用精简链板几何（几何一旦创建不可运行时切换，故按初始档位决定）
  const lowPoly = initialQualityTier !== null && initialQualityTier >= 2;
  const pitch = CHAIN_PITCH;
  const pinR = 0.11;
  const rollerR = 0.21;
  const innerGap = 0.46;
  const outerGap = 0.72;

  const plateShape = new THREE.Shape();
  const w = 0.42;
  plateShape.moveTo(-pitch / 2, -w / 2);
  plateShape.lineTo(pitch / 2, -w / 2);
  plateShape.absarc(pitch / 2, 0, w / 2, -Math.PI / 2, Math.PI / 2, false);
  plateShape.lineTo(-pitch / 2, w / 2);
  plateShape.absarc(-pitch / 2, 0, w / 2, Math.PI / 2, -Math.PI / 2, false);

  // 两处销轴孔被半径 0.11 的销轴贯穿遮挡，低配档位省略孔洞不影响可见轮廓
  if (!lowPoly) {
    const h1 = new THREE.Path();
    h1.absarc(-pitch / 2, 0, pinR * 0.95, 0, Math.PI * 2, true);
    const h2 = new THREE.Path();
    h2.absarc(pitch / 2, 0, pinR * 0.95, 0, Math.PI * 2, true);
    plateShape.holes.push(h1, h2);
  }

  // 链板几何被 240 个实例共享（120 外链节 + 120 内链节），是全场景三角面的最大来源。
  // 链板仅 0.42 宽：关闭倒角（保留锐边）＋ 圆弧细分 8/5，
  // 低配下单件由 278 面降至 88 面，全场景可省约 4.5 万三角面。
  const extrudeSettings = {
    depth: 0.08,
    bevelEnabled: false,
    curveSegments: lowPoly ? 5 : 8,
    steps: 1
  };
  sharedChainPlateGeo = new THREE.ExtrudeGeometry(plateShape, extrudeSettings);
  sharedChainPlateGeo.center();

  // 滚子被销轴贯穿遮挡、销轴半径仅 0.11，分段数减半不影响任何可见轮廓
  sharedChainRollerGeo = new THREE.CylinderGeometry(rollerR, rollerR, innerGap * 0.96, lowPoly ? 6 : 10);
  sharedChainRollerGeo.rotateX(Math.PI / 2);

  sharedChainPinOuterGeo = new THREE.CylinderGeometry(pinR, pinR, outerGap + 0.16, lowPoly ? 6 : 8);
  sharedChainPinOuterGeo.rotateX(Math.PI / 2);
}

// 高性能 InstancedMesh 链条组件
let instancedOuterPlates = null;
let instancedInnerPlates = null;
let instancedRollers = null;
let instancedPins = null;

let scene, camera, renderer, controls;
let assembly, iceGroup, sumpGroup, carrierAssembly, ringGearMesh, sunGear, mg1Group, mg1RotorGroup, mg2Group, mg2Pinion, sumGear, frontSprocket, wheelGroup, outShaftGroup, chainGroup, rearSprocketMesh, chainHitProxy, sprocketCarrier;
let icePrimaryGear;
let mainSun = null;
const fillLights = [];
let materialLib = null;
let initialQualityTier = null;
const planetMeshes = [];
let chainPathGeom = null;
let currentKine = null;

const interactiveMeshes = [];
const partsToExplode = [];

function isDescendant(parent, child) {
  let cur = child;
  while (cur) {
    if (cur === parent) return true;
    cur = cur.parent;
  }
  return false;
}

// 链条两轮公切线与包络几何精密预计算（严密外公切线几何闭环）
function computeChainGeometry() {
  const x1 = POS_SUM_X, y1 = POS_SUM_Y, r1 = R_FRONT_SPROCKET; // 15T 小链轮 (r1)
  const x2 = POS_REAR_WHEEL_X, y2 = POS_REAR_WHEEL_Y, r2 = R_REAR_SPROCKET; // 48T 大链盘 (r2)
  const dx = x2 - x1;
  const dy = y2 - y1;
  const d = Math.sqrt(dx * dx + dy * dy);
  const baseAngle = Math.atan2(dy, dx);

  // 切线长度、前后包角与闭环总长统一由 chainEnvelope 给出（与中心距二分求解共用同一公式）
  // alpha: 切线法线与连心线法向的偏移角；tangent: 单侧外公切线长度
  const { alpha, tangent: topTangentLen, arcFront, arcRear, totalLen } = chainEnvelope(r1, r2, d);

  // 上下公切线的外法线极角：
  // 上切线法线朝上偏左：baseAngle + PI/2 + alpha
  // 下切线法线朝下偏左：baseAngle - PI/2 - alpha
  const aTop = baseAngle + Math.PI / 2 + alpha;
  const aBot = baseAngle - Math.PI / 2 - alpha;

  // 预计算上/下公切线世界切点坐标与切向角 (避免动画每帧对 120 节链条重复进行数千次三角函数运算)
  const xTopStart = x2 + Math.cos(aTop) * r2;
  const yTopStart = y2 + Math.sin(aTop) * r2;
  const xTopEnd = x1 + Math.cos(aTop) * r1;
  const yTopEnd = y1 + Math.sin(aTop) * r1;
  const rotTop = Math.atan2(yTopEnd - yTopStart, xTopEnd - xTopStart);

  const xBotStart = x1 + Math.cos(aBot) * r1;
  const yBotStart = y1 + Math.sin(aBot) * r1;
  const xBotEnd = x2 + Math.cos(aBot) * r2;
  const yBotEnd = y2 + Math.sin(aBot) * r2;
  const rotBot = Math.atan2(yBotEnd - yBotStart, xBotEnd - xBotStart);

  return {
    x1, y1, r1, x2, y2, r2, d, baseAngle, alpha,
    topLen: topTangentLen,
    arcFront,
    botLen: topTangentLen,
    arcRear,
    totalLen,
    aTop, aBot,
    xTopStart, yTopStart, xTopEnd, yTopEnd, rotTop,
    xBotStart, yBotStart, xBotEnd, yBotEnd, rotBot
  };
}

// 链条链节中心与小链轮齿槽的咬合相位偏移量 (弧长制)。
// 初始相位对齐 (initSceneAndModels) 与逐帧更新 (updateChainLinks) 共用同一解析式，
// 避免两处公式各自演化后漂移，导致链条与链轮齿槽错位。
// 原理：链节由前后相距 pitch 的两滚子组成，要使双滚子落入相邻齿槽弧底 (0.84*step)，
// 链节中心在小链轮上必须精准对齐齿顶中心 (0.34*stepFront)。
function computeChainPhaseAlignOffset(g) {
  const stepFront = (Math.PI * 2) / Z_FRONT_SPROCKET;
  const actualAtS0 = g.aTop - g.topLen / R_FRONT_SPROCKET - initialPhase.sumShaft;
  let angleDiff = (0.34 * stepFront - actualAtS0) % stepFront;
  if (angleDiff < 0) angleDiff += stepFront;
  return angleDiff * R_FRONT_SPROCKET;
}

// 创建轻量化链条射线碰撞代理网格 (仅约 380 个低阶三角面，替代遍历 120 组链节、数百个复杂 Extrude 网格)
function createChainHitProxy(g) {
  const points = [];
  const nTangent = 8;
  for (let i = 0; i <= nTangent; i++) {
    const t = i / nTangent;
    points.push(new THREE.Vector3(
      g.xTopStart + t * (g.xTopEnd - g.xTopStart),
      g.yTopStart + t * (g.yTopEnd - g.yTopStart),
      0
    ));
  }
  const nFront = 10;
  for (let i = 1; i <= nFront; i++) {
    const t = i / nFront;
    const ang = g.aTop + t * (Math.PI - 2 * g.alpha);
    points.push(new THREE.Vector3(
      g.x1 + Math.cos(ang) * g.r1,
      g.y1 + Math.sin(ang) * g.r1,
      0
    ));
  }
  for (let i = 1; i <= nTangent; i++) {
    const t = i / nTangent;
    points.push(new THREE.Vector3(
      g.xBotStart + t * (g.xBotEnd - g.xBotStart),
      g.yBotStart + t * (g.yBotEnd - g.yBotStart),
      0
    ));
  }
  const nRear = 14;
  for (let i = 1; i < nRear; i++) {
    const t = i / nRear;
    const ang = g.aBot + t * (Math.PI + 2 * g.alpha);
    points.push(new THREE.Vector3(
      g.x2 + Math.cos(ang) * g.r2,
      g.y2 + Math.sin(ang) * g.r2,
      0
    ));
  }

  const curve = new THREE.CatmullRomCurve3(points, true);
  const tubeGeo = new THREE.TubeGeometry(curve, 32, 0.45, 6, true);
  const proxyMat = new THREE.MeshBasicMaterial({
    colorWrite: false,
    depthWrite: false
  });
  return new THREE.Mesh(tubeGeo, proxyMat);
}

function initSceneAndModels() {
  // MSAA 是 WebGLRenderer 的构造参数，创建后无法切换，必须在建模前确定初始档位
  initialQualityTier = resolveInitialTier();
  const container = document.getElementById('canvas-container');
  const { w: width, h: height } = getViewportSize();

  scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0a1120);

  camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 2000);
  camera.position.set(25.5, 20, 36);

  renderer = new THREE.WebGLRenderer({
    antialias: QUALITY_TIERS[initialQualityTier].msaa,
    alpha: false,
    powerPreference: "high-performance"
  });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.35;
  container.appendChild(renderer.domElement);

  controls = new THREE.OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  // 视口观察焦点偏向动力核心机构 (X=8.5，让发动机、行星排与电驱动中枢处于视觉核心，整车适度右偏)
  controls.target.set(8.5, 4.2, 0);
  controls.maxPolarAngle = Math.PI / 2 + 0.08;
  // 限制滚轮放大下限：r128 OrbitControls 默认 minZoom=0 允许无限放大，
  // 过度缩放进机身内部后完全丧失观察意义（且会放大锯齿与阴影瑕疵）
  controls.minZoom = 0.25;

  // 根据视口屏幕宽度自动计算并应用最佳等比缩放
  updateResponsiveScale();

  // 工业级高亮布光
  const ambientLight = new THREE.AmbientLight(0xffffff, 1.35);
  scene.add(ambientLight);

  mainSun = new THREE.DirectionalLight(0xfffdf5, 1.85);
  mainSun.position.set(25, 45, 35);
  mainSun.castShadow = true;
  mainSun.shadow.mapSize.width = 2048;
  mainSun.shadow.mapSize.height = 2048;
  mainSun.shadow.bias = -0.0001;
  // 阴影视锥按光空间包围盒收紧：整车装配体（不含地面网格）世界包围盒约为
  // x ∈ [-13.4, 36.5]、y ∈ [-8.3, 16.8]、z ∈ [-6.7, 6.7]；沿主光方向 (25,45,35)→原点 投影后，
  // 横向 ∈ [-12.6, 31.4]、纵向 ∈ [-22.8, 18.2]、深度 ∈ [35.6, 66.9]。
  // 原 bottom=-16 会把后轮下半部裁出视锥（该区域完全不参与投影），已改为 -26；
  // 下列各边界相对上述投影范围均保留约 2 单位余量（top 原为 18，低于凸轮轴罩顶点 18.2，已改为 20）。
  mainSun.shadow.camera.left = -18;
  mainSun.shadow.camera.right = 36;
  mainSun.shadow.camera.top = 20;
  mainSun.shadow.camera.bottom = -26;
  mainSun.shadow.camera.near = 30;
  mainSun.shadow.camera.far = 90;
  scene.add(mainSun);

  const fillLightFront = new THREE.DirectionalLight(0x38bdf8, 1.0);
  fillLightFront.position.set(-30, 20, 30);
  scene.add(fillLightFront);

  const backLight = new THREE.DirectionalLight(0xa78bfa, 0.9);
  backLight.position.set(15, 15, -35);
  scene.add(backLight);

  const bottomBounceLight = new THREE.DirectionalLight(0xe2e8f0, 0.65);
  bottomBounceLight.position.set(0, -25, 0);
  scene.add(bottomBounceLight);
  // 三盏补光按档位逐个关闭：每盏方向光都会进入 MeshStandardMaterial 的片元光照循环
  fillLights.push(fillLightFront, backLight, bottomBounceLight);

  // Floor Grid (地面切线高度由轮胎外半径与后轴高度派生，与 160/60-R17 外径严格贴合)
  const grid = new THREE.GridHelper(100, 100, 0x334155, 0x1e293b);
  grid.position.set(8.5, GROUND_Y, 0);
  scene.add(grid);

  // 材质库
  const tireTexture = createTireTexture();
  const materials = {
    aluminumCase: new THREE.MeshStandardMaterial({ color: 0xd8dee9, metalness: 0.85, roughness: 0.30 }),
    aluminumMachined: new THREE.MeshStandardMaterial({ color: 0xe5e9f0, metalness: 0.90, roughness: 0.18 }),
    iceHead: new THREE.MeshStandardMaterial({ color: 0xb48ead, metalness: 0.82, roughness: 0.28 }),
    carrier: new THREE.MeshStandardMaterial({ color: 0x0284c7, metalness: 0.84, roughness: 0.25 }),
    carrierPlate: new THREE.MeshStandardMaterial({ color: 0x38bdf8, metalness: 0.86, roughness: 0.22 }),
    sun: new THREE.MeshStandardMaterial({ color: 0xef4444, metalness: 0.85, roughness: 0.25 }),
    planet: new THREE.MeshStandardMaterial({ color: 0xf1f5f9, metalness: 0.96, roughness: 0.13 }),
    ring: new THREE.MeshStandardMaterial({ color: 0x10b981, metalness: 0.85, roughness: 0.25 }),
    mg1Body: new THREE.MeshStandardMaterial({ color: 0xef4444, metalness: 0.85, roughness: 0.25 }),
    mg2Body: new THREE.MeshStandardMaterial({ color: 0xfbbf24, metalness: 0.80, roughness: 0.28 }),
    mg2Pinion: new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.86, roughness: 0.24 }),
    sumShaft: new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.92, roughness: 0.20 }),
    steelShaft: new THREE.MeshStandardMaterial({ color: 0xd1d5db, metalness: 0.95, roughness: 0.14 }),
    bearingSteel: new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.92, roughness: 0.16 }),
    chainOuter: new THREE.MeshStandardMaterial({ color: 0xf97316, metalness: 0.85, roughness: 0.28 }),
    chainInner: new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.90, roughness: 0.30 }),
    chainPin: new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.95, roughness: 0.15 }),
    chainSprocket: new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.88, roughness: 0.24 }),
    rubber: new THREE.MeshStandardMaterial({
      map: tireTexture,
      bumpMap: tireTexture,
      bumpScale: 0.35,
      color: 0x222831,
      roughness: 0.72,
      metalness: 0.08,
      side: THREE.DoubleSide
    }),
    wheelRim: new THREE.MeshStandardMaterial({
      color: 0x475569,
      metalness: 0.92,
      roughness: 0.22,
      side: THREE.DoubleSide
    })
  };
  materialLib = materials;

  assembly = new THREE.Group();
  scene.add(assembly);

  // --- A. 500cc 并列双缸发动机 (ICE) ---
  iceGroup = new THREE.Group();
  iceGroup.position.set(POS_ICE_X, POS_ICE_Y, 0);

  const crankcaseMainGeo = new THREE.CylinderGeometry(2.40, 2.40, 6.8, 32);
  crankcaseMainGeo.rotateX(Math.PI / 2);
  const crankcaseMain = new THREE.Mesh(crankcaseMainGeo, materials.aluminumCase);
  crankcaseMain.position.set(0, 0, -0.2);
  crankcaseMain.castShadow = true;
  iceGroup.add(crankcaseMain);

  // --- 紧凑实用型精简曲轴油底壳总成 (低趴平底包络，极简高刚度压铸结构，适配 R=2.40 紧凑曲轴箱) ---
  sumpGroup = new THREE.Group();

  // 1. 低趴流线型油底壳主体 (2D 截面拉伸成型)
  // - 顶部连接法兰 Y = -1.90，严密贴合短行程 R=2.40 曲轴箱下分合面
  // - 底部顺应曲轴回转圆周平缓收拢至 Y = -2.48，厚度紧凑低趴 (仅 0.58 单位 ≈ 16mm)
  // - 后端以平滑斜面 (X: 0.40 ~ 1.10) 向上内收避让 MG1，与下方电机机壳保持 >= 15mm 充裕净空
  // - 前端平滑上收至 X = -2.25 迎风面，整体造型精炼干练、无突兀外挂部件
  const sumpProfile = new THREE.Shape();
  sumpProfile.moveTo(-2.25, -1.90);
  sumpProfile.lineTo(1.10, -1.90);      // 顶部安装法兰基准线
  sumpProfile.lineTo(0.40, -2.48);      // 后端平滑斜面内收，从容避让 MG1 机壳
  sumpProfile.lineTo(-1.60, -2.48);     // 低趴集油池底板 (紧凑包裹超短行程曲轴回转半径)
  sumpProfile.lineTo(-2.25, -2.10);     // 前部迎风导流平滑过渡斜面
  sumpProfile.closePath();

  const sumpExtrudeSettings = {
    steps: 1,
    depth: 5.4,
    bevelEnabled: true,
    bevelThickness: 0.08,
    bevelSize: 0.08,
    bevelOffset: 0,
    bevelSegments: 3
  };
  const sumpMainGeo = new THREE.ExtrudeGeometry(sumpProfile, sumpExtrudeSettings);
  sumpMainGeo.translate(0, 0, -2.9);
  const sumpMain = new THREE.Mesh(sumpMainGeo, materials.aluminumCase);
  sumpMain.castShadow = true;
  sumpMain.receiveShadow = true;
  sumpGroup.add(sumpMain);

  // 2. 一体式精整分合面法兰 (紧贴中箱分合面周边)
  const flangeProfile = new THREE.Shape();
  flangeProfile.moveTo(-2.32, -1.85);
  flangeProfile.lineTo(1.18, -1.85);
  flangeProfile.lineTo(1.18, -1.97);
  flangeProfile.lineTo(-2.32, -1.97);
  flangeProfile.closePath();
  const flangeGeo = new THREE.ExtrudeGeometry(flangeProfile, {
    steps: 1,
    depth: 5.56,
    bevelEnabled: true,
    bevelThickness: 0.03,
    bevelSize: 0.03,
    bevelSegments: 2
  });
  flangeGeo.translate(0, 0, -2.98);
  const sumpFlange = new THREE.Mesh(flangeGeo, materials.aluminumMachined);
  sumpGroup.add(sumpFlange);

  // 3. 紧固法兰螺栓 (6颗紧凑排布)
  const sumpBoltGeo = new THREE.CylinderGeometry(0.08, 0.08, 0.16, 6);
  const boltCoords = [
    [-2.15, -1.82, -2.65],
    [-2.15, -1.82, 2.25],
    [1.05, -1.82, -2.65],
    [1.05, -1.82, 2.25],
    [-0.55, -1.82, -2.75],
    [-0.55, -1.82, 2.35]
  ];
  boltCoords.forEach(([bx, by, bz]) => {
    const bolt = new THREE.Mesh(sumpBoltGeo, materials.steelShaft);
    bolt.position.set(bx, by, bz);
    sumpGroup.add(bolt);
  });

  // 4. 底壳一体化导流与加强筋条 (底壳平底加强与微散热筋)
  const finGeo = new THREE.BoxGeometry(1.60, 0.06, 0.08);
  const finPositionsZ = [-1.9, -0.9, 0.1];
  finPositionsZ.forEach(fz => {
    const fin = new THREE.Mesh(finGeo, materials.aluminumMachined);
    fin.position.set(-0.60, -2.52, fz);
    sumpGroup.add(fin);
  });

  // 5. 垂直朝下且偏向左侧 (+Z 轴) 的磁性机油放油螺栓
  // - 偏向左侧 (+Z = 1.65)：完美兼顾机车支起左侧边撑倾斜 (10°~15°) 驻车时的重力最低汇油点，机油彻底排空
  // - 垂直朝下 (-Y 轴)：套筒扳手从车底开阔处垂直接入，距外移后的主齿轮端面 (Z = 4.25) 保持 >70mm 充裕横向间隙，彻底杜绝齿轮遮挡
  const drainBossGeo = new THREE.CylinderGeometry(0.32, 0.32, 0.10, 10);
  const drainBoss = new THREE.Mesh(drainBossGeo, materials.aluminumCase);
  drainBoss.position.set(-0.90, -2.50, 1.65);
  sumpGroup.add(drainBoss);

  const washerGeo = new THREE.CylinderGeometry(0.24, 0.24, 0.04, 8);
  const washer = new THREE.Mesh(washerGeo, materials.mg2Pinion); // 紫铜/青铜密封垫圈
  washer.position.set(-0.90, -2.56, 1.65);
  sumpGroup.add(washer);

  const drainPlugGeo = new THREE.CylinderGeometry(0.18, 0.18, 0.14, 6); // 六角放油塞
  const drainPlug = new THREE.Mesh(drainPlugGeo, materials.steelShaft);
  drainPlug.position.set(-0.90, -2.63, 1.65);
  sumpGroup.add(drainPlug);

  iceGroup.add(sumpGroup);

  const crankDeckSkirtGeo = new THREE.BoxGeometry(5.2, 2.2, 6.6);
  const crankDeckSkirt = new THREE.Mesh(crankDeckSkirtGeo, materials.aluminumCase);
  crankDeckSkirt.rotation.z = ICE_TILT;
  crankDeckSkirt.position.set(-0.60, 1.25, -0.2);
  iceGroup.add(crankDeckSkirt);

  // 现代大缸径超短行程 500cc 并列双缸 DOHC 引擎参数：
  // 缸径 75.0mm (R_bore=1.36)，水套缸壁外径约 98mm (R=1.80)，超短行程 56.5mm (排量 499.2cc，压缩比 11.5:1)
  // 缸头采用现代赛车级超薄高集成一体式压铸设计，厚度大幅压缩，各分合面紧密严密闭合
  const cylinderBank = new THREE.Group();
  const BANK_OFFSET = 2.30; // 适配 R=2.40 紧凑短行程曲轴箱中心至中箱分合基准面
  cylinderBank.rotation.z = ICE_TILT;
  cylinderBank.position.set(-BANK_OFFSET * Math.sin(ICE_TILT), BANK_OFFSET * Math.cos(ICE_TILT), -0.2);

  // 下部分合面安装底板 (Y: 0.0 ~ 0.40)
  const deckGeo = new THREE.BoxGeometry(5.2, 0.40, 6.6);
  const deckMesh = new THREE.Mesh(deckGeo, materials.aluminumCase);
  deckMesh.position.y = 0.20;
  cylinderBank.add(deckMesh);

  // 缸心距 88mm (Z = ±1.60)，超短行程缸体高度紧凑收拢至 4.4 单位 (Y: 0.40 ~ 4.80)
  const zBores = [-1.60, 1.60];
  const sharedFinGeo = new THREE.CylinderGeometry(2.05, 2.05, 0.15, 32); // 外散热/水套外廓直径约 113mm
  zBores.forEach((zb) => {
    // 气缸体套管 (对应 75mm 缸径，外壁直径约 98mm，高度 4.4 单位，顶端无缝接合上甲板)
    const singleCylGeo = new THREE.CylinderGeometry(1.80, 1.78, 4.4, 32);
    const singleCyl = new THREE.Mesh(singleCylGeo, materials.aluminumCase);
    singleCyl.position.set(0, 2.60, zb);
    singleCyl.castShadow = true;
    cylinderBank.add(singleCyl);

    // 7 组微散热导流片，疏朗匀称分布于中下部水套
    for (let f = 0; f < 7; f++) {
      const fin = new THREE.Mesh(sharedFinGeo, materials.aluminumMachined);
      fin.position.set(0, 0.80 + f * 0.46, zb);
      cylinderBank.add(fin);
    }
  });

  // 1. 气缸体连体封闭式上甲板 (Closed-Deck 一体压铸实心箱体，消除两缸间隙，形成严密平整的缸垫结合面 Y=4.80)
  const upperDeckGeo = new THREE.BoxGeometry(5.02, 0.36, 6.42);
  const upperDeck = new THREE.Mesh(upperDeckGeo, materials.aluminumCase);
  upperDeck.position.y = 4.62;
  upperDeck.castShadow = false; // 阴影只落在不接收阴影的零件上，关闭以精简阴影 Pass
  cylinderBank.add(upperDeck);

  // 2. 金属气缸盖密封垫片 (多层钢 MLS 密封垫，Y: 4.80 ~ 4.85 严丝合缝压实)
  const headGasketGeo = new THREE.BoxGeometry(5.04, 0.05, 6.44);
  const headGasket = new THREE.Mesh(headGasketGeo, materials.steelShaft);
  headGasket.position.y = 4.825;
  cylinderBank.add(headGasket);

  // 3. 物理保真型高集成 DOHC 铸铝气缸盖本体 (厚度调优至 1.35 单位 ≈ 37.3mm，Y: 4.85 ~ 6.20，真实容纳浅双坡燃烧室、水套与气道)
  const headGeo = new THREE.BoxGeometry(4.96, 1.35, 6.36);
  const headMesh = new THREE.Mesh(headGeo, materials.aluminumCase);
  headMesh.position.y = 5.525;
  headMesh.castShadow = true;
  cylinderBank.add(headMesh);

  // 4. 气门室罩盖周边密封胶条与精整压紧法兰 (Y: 6.20 ~ 6.25，严密封口)
  const coverGasketGeo = new THREE.BoxGeometry(4.98, 0.05, 6.38);
  const coverGasket = new THREE.Mesh(coverGasketGeo, materials.steelShaft);
  coverGasket.position.y = 6.225;
  cylinderBank.add(coverGasket);

  // 5. 现代超低趴一体成型封闭式气门室罩盖总成 (分合底板 Y: 6.25 ~ 6.47，平滑圆润包裹双凸轮轴)
  const valveCoverBaseGeo = new THREE.BoxGeometry(4.90, 0.22, 6.30);
  const valveCoverBase = new THREE.Mesh(valveCoverBaseGeo, materials.aluminumMachined);
  valveCoverBase.position.y = 6.36;
  valveCoverBase.castShadow = false; // 阴影只落在不接收阴影的零件上，关闭以精简阴影 Pass
  cylinderBank.add(valveCoverBase);

  // 进排气双凸轮轴一体化平滑封闭拱罩 (半径 0.62 对应回转直径约 34mm，轴心沉于 Y=6.38，拱顶最高 7.00，紧致封闭、无任何裸露裂缝)
  const camLobeGeo = new THREE.CylinderGeometry(0.62, 0.62, 6.26, 16);
  camLobeGeo.rotateX(Math.PI / 2);

  const camLobeF = new THREE.Mesh(camLobeGeo, materials.aluminumMachined);
  camLobeF.position.set(-1.18, 6.38, 0); // 排气侧一体拱罩
  camLobeF.castShadow = false; // 阴影只落在不接收阴影的零件上，关闭以精简阴影 Pass
  cylinderBank.add(camLobeF);

  const camLobeR = new THREE.Mesh(camLobeGeo, materials.aluminumMachined);
  camLobeR.position.set(1.18, 6.38, 0);  // 进气侧一体拱罩
  camLobeR.castShadow = false; // 阴影只落在不接收阴影的零件上，关闭以精简阴影 Pass
  cylinderBank.add(camLobeR);

  // 紧凑型点火线圈盖帽与火花塞井 (齐平嵌于双凸轮轴拱顶之间的中心微凹槽内 Y=6.55)
  const coilCapGeo = new THREE.CylinderGeometry(0.32, 0.32, 0.18, 8);
  zBores.forEach((zb) => {
    const coilCap = new THREE.Mesh(coilCapGeo, materials.steelShaft);
    coilCap.position.set(0, 6.55, zb);
    cylinderBank.add(coilCap);
  });

  // 气门室罩盖周边紧固法兰螺栓 (6 颗精细螺栓沿周边均匀锁紧，体现严密机械闭合感)
  const coverBoltGeo = new THREE.CylinderGeometry(0.12, 0.12, 0.16, 6);
  const boltPositions = [
    [-1.85, 6.45, -2.55],
    [-1.85, 6.45, 2.55],
    [0.0, 6.45, -2.65],
    [0.0, 6.45, 2.65],
    [1.85, 6.45, -2.55],
    [1.85, 6.45, 2.55]
  ];
  boltPositions.forEach(([bx, by, bz]) => {
    const bolt = new THREE.Mesh(coverBoltGeo, materials.steelShaft);
    bolt.position.set(bx, by, bz);
    cylinderBank.add(bolt);
  });

  iceGroup.add(cylinderBank);

  const crankSnoutGeo = new THREE.CylinderGeometry(1.3, 1.3, 1.8, 32);
  crankSnoutGeo.rotateX(Math.PI / 2);
  const crankSnout = new THREE.Mesh(crankSnoutGeo, materials.aluminumCase);
  crankSnout.position.set(0, 0, 2.4);
  iceGroup.add(crankSnout);

  const crankShaftGeo = new THREE.CylinderGeometry(0.62, 0.62, 2.6, 14);
  crankShaftGeo.rotateX(Math.PI / 2);
  const crankShaft = new THREE.Mesh(crankShaftGeo, materials.steelShaft);
  crankShaft.position.set(0, 0, 3.35);
  iceGroup.add(crankShaft);

  // 曲轴输出齿轮 (48T实心盘面，带3组同色系深钛钢旋转定位 Marker，轴向布置于 Z_PRIMARY_GEAR)
  icePrimaryGear = createExternalGearMesh(Z_ICE, R_ICE, 0.85, materials.aluminumMachined, false, 0, true, 0.18, 1.40, 0x64748b, 3);
  icePrimaryGear.position.set(0, 0, Z_PRIMARY_GEAR);
  iceGroup.add(icePrimaryGear);
  assembly.add(iceGroup);

  // --- B. MG1 调速电机 ---
  mg1Group = new THREE.Group();
  mg1Group.position.set(POS_PSD_X, POS_PSD_Y, -1.0);

  // MG1 额定 10kW / 峰值 20kW，作为直径基准: R=2.45，轴向有效长度 4.4
  const mg1Geo = new THREE.CylinderGeometry(2.45, 2.45, 4.4, 32);
  mg1Geo.rotateX(Math.PI / 2);
  const mg1Housing = new THREE.Mesh(mg1Geo, materials.mg1Body);
  mg1Housing.castShadow = true;
  mg1Group.add(mg1Housing);

  const sharedMg1RibGeo = new THREE.CylinderGeometry(2.53, 2.53, 0.16, 32);
  sharedMg1RibGeo.rotateX(Math.PI / 2);
  for (let m = 0; m < 5; m++) {
    const rib = new THREE.Mesh(sharedMg1RibGeo, materials.aluminumMachined);
    rib.position.set(0, 0, -1.6 + m * 0.8);
    mg1Group.add(rib);
  }

  // MG1 转子与贯通轴总成 (独立于定子机壳旋转)
  mg1RotorGroup = new THREE.Group();

  // MG1 / 太阳轮贯通轴：贯穿行星架中心轴孔，由齿轮轴孔内的套接轴承支承，左端伸出输入大齿轮端面；
  // 右端同样穿出电机壳体后端面 0.5，用以接入变速箱壳体支承轴承（轴承本体无需绘制）
  const mg1ShaftGeo = new THREE.CylinderGeometry(0.52, 0.52, 9.15, 14); // 组内 Z: -2.725 ~ 6.425 (世界 Z: -3.725 ~ 5.425)
  mg1ShaftGeo.rotateX(Math.PI / 2);
  const mg1Shaft = new THREE.Mesh(mg1ShaftGeo, materials.steelShaft);
  mg1Shaft.position.set(0, 0, 1.85);
  mg1RotorGroup.add(mg1Shaft);

  // 贯通轴前端轴承锁紧螺母
  const shaftNutGeo = new THREE.CylinderGeometry(0.80, 0.80, 0.30, 6);
  shaftNutGeo.rotateX(Math.PI / 2);
  const shaftNut = new THREE.Mesh(shaftNutGeo, materials.steelShaft);
  shaftNut.position.set(0, 0, 6.30);
  mg1RotorGroup.add(shaftNut);

  mg1Group.add(mg1RotorGroup);
  assembly.add(mg1Group);

  // 太阳轮 (18T, 内部模数 0.078, R=0.702)
  // 太阳轮中心挖空至 R=0.52，正好等于 MG1 电机轴直径 1.04 的一半，轴贯穿其中且端面处严丝合缝
  sunGear = createExternalGearMesh(Z_SUN, R_SUN, 0.88, materials.sun, true, 0.52, false, 0, 0, null, 3, 0.8);
  sunGear.position.set(POS_PSD_X, POS_PSD_Y, PLANETARY_PLANE_Z);
  assembly.add(sunGear);

  // --- C. 行星架总成 (69T 大齿轮 + 刚性传动筒 + 镂空双挡板 + 3个 18T 行星轮) ---
  carrierAssembly = new THREE.Group();
  carrierAssembly.position.set(POS_PSD_X, POS_PSD_Y, 0);

  // 行星架输入大齿轮 (69T，轴向位置 Z_PRIMARY_GEAR 与曲轴齿轮精确共面)
  const carrierInputGear = createExternalGearMesh(Z_CARRIER_IN, R_CARRIER_IN, 0.85, materials.carrier, true, 1.07, true, 0.24, 2.18, 0x38bdf8, 3);
  carrierInputGear.position.set(0, 0, Z_PRIMARY_GEAR);
  carrierAssembly.add(carrierInputGear);

  // 压装于轴孔内的深沟球轴承 (外径适度扩大至 1.05，为标准截面系列；内孔仍套装 R=0.52 贯通轴)
  const bearingShape = new THREE.Shape();
  bearingShape.absarc(0, 0, 1.05, 0, Math.PI * 2, false);
  const bearingBore = new THREE.Path();
  bearingBore.absarc(0, 0, 0.54, 0, Math.PI * 2, true);
  bearingShape.holes.push(bearingBore);
  const carrierBearingGeo = new THREE.ExtrudeGeometry(bearingShape, {
    depth: 0.84,
    bevelEnabled: true,
    bevelSegments: 1,
    steps: 1,
    bevelSize: 0.02,
    bevelThickness: 0.02,
    curveSegments: 48
  });
  carrierBearingGeo.center();
  const carrierBearing = new THREE.Mesh(carrierBearingGeo, materials.bearingSteel);
  carrierBearing.position.set(0, 0, Z_PRIMARY_GEAR);
  carrierAssembly.add(carrierBearing);

  const carrierSpiderGroup = new THREE.Group();
  carrierSpiderGroup.position.set(0, 0, PLANETARY_PLANE_Z);

  const planetCenterDist = R_SUN + R_PLANET;

  const flangeShape = new THREE.Shape();
  flangeShape.absarc(0, 0, 1.78, 0, Math.PI * 2, false);
  const flangeHole = new THREE.Path();
  flangeHole.absarc(0, 0, 0.88, 0, Math.PI * 2, true);
  flangeShape.holes.push(flangeHole);

  // 挡板开设 3 个行星销轴安装通孔，销轴贯穿显露
  for (let i = 0; i < 3; i++) {
    const pinAngle = (i * Math.PI * 2) / 3;
    const px = Math.cos(pinAngle) * planetCenterDist;
    const py = Math.sin(pinAngle) * planetCenterDist;
    const pinHole = new THREE.Path();
    pinHole.absarc(px, py, 0.21, 0, Math.PI * 2, true);
    flangeShape.holes.push(pinHole);
  }

  const sharedFlangeGeo = new THREE.ExtrudeGeometry(flangeShape, {
    depth: 0.14,
    bevelEnabled: true,
    bevelSegments: 1,
    steps: 1,
    bevelSize: 0.02,
    bevelThickness: 0.02
  });
  sharedFlangeGeo.center();

  // 适当加大挡板间距 (Z=±0.55, 内侧净间距 0.96)，避免紧夹厚度 0.78 的行星齿轮造成干涉
  const outerFlange = new THREE.Mesh(sharedFlangeGeo, materials.carrierPlate);
  outerFlange.position.set(0, 0, 0.55);
  carrierSpiderGroup.add(outerFlange);

  const innerFlange = new THREE.Mesh(sharedFlangeGeo, materials.carrierPlate);
  innerFlange.position.set(0, 0, -0.55);
  carrierSpiderGroup.add(innerFlange);

  const pinGeo = new THREE.CylinderGeometry(0.20, 0.20, 1.36, 10);
  pinGeo.rotateX(Math.PI / 2);

  // 销轴端盖/轴承限位凸缘几何体 (凸显于挡板外表面)
  const pinCapGeo = new THREE.CylinderGeometry(0.27, 0.27, 0.06, 10);
  pinCapGeo.rotateX(Math.PI / 2);

  // 行星齿轮共享几何体 (单例化避免重复执行 3 次高开销 Extrude 剖分)
  const sharedPlanetBaseMesh = createExternalGearMesh(Z_PLANET, R_PLANET, 0.78, materials.planet, false, 0, false, 0, 0, null, 3, 0.8);
  const sharedPlanetGeo = sharedPlanetBaseMesh.geometry;

  for (let i = 0; i < 3; i++) {
    const pinAngle = (i * Math.PI * 2) / 3;
    const px = Math.cos(pinAngle) * planetCenterDist;
    const py = Math.sin(pinAngle) * planetCenterDist;

    // 贯穿行星齿轮与内外双挡板的实心销轴
    const pin = new THREE.Mesh(pinGeo, materials.steelShaft);
    pin.position.set(px, py, 0);
    carrierSpiderGroup.add(pin);

    // 外侧挡板凸显的销轴端盖
    const capOuter = new THREE.Mesh(pinCapGeo, materials.steelShaft);
    capOuter.position.set(px, py, 0.63);
    carrierSpiderGroup.add(capOuter);

    // 内侧挡板凸显的销轴端盖
    const capInner = new THREE.Mesh(pinCapGeo, materials.steelShaft);
    capInner.position.set(px, py, -0.63);
    carrierSpiderGroup.add(capInner);

    // 行星齿轮 (厚度 0.78，共享 Geometry)
    const planetMesh = (i === 0) ? sharedPlanetBaseMesh : new THREE.Mesh(sharedPlanetGeo, materials.planet);
    planetMesh.castShadow = true;
    planetMesh.receiveShadow = true;
    planetMesh.position.set(px, py, 0);
    carrierSpiderGroup.add(planetMesh);
    planetMeshes.push({ mesh: planetMesh, index: i, angleOffset: pinAngle });
  }

  carrierAssembly.add(carrierSpiderGroup);

  // 行星架刚性连接三柱：精确位于 3 个行星销轴所在位置 (R=1.62, 0°/120°/240°)，
  // 柱径 R=0.35 明显大于销轴 R=0.20，可旋入紧固并将输入大齿轮刚性联结至双挡板
  // 轴向跨度适配 Z_PRIMARY_GEAR = 4.25：柱长 0.95，中心 Z = 3.42，横跨外侧挡板 (前端面 Z=3.02) 至输入大齿轮背面 (Z=3.825)
  const sharedStrutGeo = new THREE.CylinderGeometry(0.35, 0.35, 0.95, 12);
  sharedStrutGeo.rotateX(Math.PI / 2);
  for (let i = 0; i < 3; i++) {
    const strutAngle = (i * Math.PI * 2) / 3;
    const sx = Math.cos(strutAngle) * planetCenterDist;
    const sy = Math.sin(strutAngle) * planetCenterDist;
    const strut = new THREE.Mesh(sharedStrutGeo, materials.carrier);
    strut.position.set(sx, sy, 3.42);
    strut.castShadow = false; // 阴影只落在不接收阴影的零件上，关闭以精简阴影 Pass
    carrierAssembly.add(strut);
  }

  assembly.add(carrierAssembly);

  // --- D. 一体化轻量高刚度双齿齿圈 (内齿 48T, 外齿 60T) ---
  ringGearMesh = createDualGearedRingMesh(Z_RING_INT, R_RING_INT, Z_RING_EXT, R_RING_EXT, 0.88, materials.ring, 0.8);
  ringGearMesh.position.set(POS_PSD_X, POS_PSD_Y, PLANETARY_PLANE_Z);
  assembly.add(ringGearMesh);

  // --- E. MG2 主驱动电机 ---
  mg2Group = new THREE.Group();
  mg2Group.position.set(POS_MG2_X, POS_MG2_Y, 0);

  // MG2 额定 15kW / 峰值 30kW，功率为 MG1 的 1.5 倍:
  // 按峰值功率 ∝ 有效铁芯体积 ∝ r²·L (相同磁热负荷与相近峰值转速)，同长度 4.4 下 R = 2.45·√1.5 ≈ 3.00
  const mg2Geo = new THREE.CylinderGeometry(3.00, 3.00, 4.4, 32);
  mg2Geo.rotateX(Math.PI / 2);
  const mg2Housing = new THREE.Mesh(mg2Geo, materials.mg2Body);
  mg2Housing.position.set(0, 0, -1.0);
  mg2Housing.castShadow = true;
  mg2Group.add(mg2Housing);

  const sharedMg2RibGeo = new THREE.CylinderGeometry(3.08, 3.08, 0.18, 32);
  sharedMg2RibGeo.rotateX(Math.PI / 2);
  for (let m = 0; m < 6; m++) {
    const rib = new THREE.Mesh(sharedMg2RibGeo, materials.aluminumMachined);
    rib.position.set(0, 0, -2.5 + m * 0.62);
    mg2Group.add(rib);
  }

  // MG2 贯通轴：左端穿出壳体并经小齿轮驱动副轴；右端同样穿出电机壳体后端面 0.5，
  // 用以接入变速箱壳体支承轴承（轴承本体无需绘制）
  const mg2ShaftGeo = new THREE.CylinderGeometry(0.52, 0.52, 6.5, 14); // 组内 Z: -3.70 ~ 2.80
  mg2ShaftGeo.rotateX(Math.PI / 2);
  const mg2Shaft = new THREE.Mesh(mg2ShaftGeo, materials.steelShaft);
  mg2Shaft.position.set(0, 0, -0.45);
  mg2Group.add(mg2Shaft);

  // MG2 驱动小齿轮 (27T实心盘面，带单组深青铜/钛金旋转定位 Marker)
  mg2Pinion = createExternalGearMesh(Z_MG2_PINION, R_MG2, 0.85, materials.mg2Pinion, false, 0, true, 0.10, 0.70, 0x78350f, 1);
  mg2Pinion.position.set(0, 0, PLANETARY_PLANE_Z);
  mg2Group.add(mg2Pinion);
  assembly.add(mg2Group);

  // --- F. 副轴动力汇总总成 (大齿轮 81T、阶梯轴与 15T 小链轮完全刚性一体化) ---
  outShaftGroup = new THREE.Group();
  outShaftGroup.position.set(POS_SUM_X, POS_SUM_Y, 0);

  // 1. 副轴汇总大齿轮 (81T实心盘面)，带3组同色系深钛钢旋转定位 Marker
  sumGear = createExternalGearMesh(Z_SUM_GEAR, R_SUM, 0.88, materials.aluminumMachined, false, 0, true, 0.20, 2.20, 0x64748b, 3);
  sumGear.position.set(0, 0, PLANETARY_PLANE_Z);
  outShaftGroup.add(sumGear);

  const sumFlangeGeo = new THREE.CylinderGeometry(1.4, 1.6, 0.4, 24);
  sumFlangeGeo.rotateX(Math.PI / 2);
  const sumFlange = new THREE.Mesh(sumFlangeGeo, materials.steelShaft);
  sumFlange.position.set(0, 0, 2.85);
  outShaftGroup.add(sumFlange);

  // 2. 贯穿阶梯传动实心轴
  const sumShaftRodGeo = new THREE.CylinderGeometry(0.72, 0.72, 2.1, 14);
  sumShaftRodGeo.rotateX(Math.PI / 2);
  const sumShaftRod = new THREE.Mesh(sumShaftRodGeo, materials.steelShaft);
  sumShaftRod.position.set(0, 0, 3.45);
  outShaftGroup.add(sumShaftRod);

  // 3. 终传 15T 小链轮，与副轴完全一体化花键紧固
  frontSprocket = createExternalGearMesh(Z_FRONT_SPROCKET, R_FRONT_SPROCKET, 0.36, materials.chainSprocket, false, 0);
  frontSprocket.position.set(0, 0, CHAIN_PLANE_Z);
  outShaftGroup.add(frontSprocket);

  // 4. 小链轮锁紧轴端压板螺栓
  const lockNutGeo = new THREE.CylinderGeometry(0.55, 0.55, 0.28, 6);
  lockNutGeo.rotateX(Math.PI / 2);
  const lockNut = new THREE.Mesh(lockNutGeo, materials.steelShaft);
  lockNut.position.set(0, 0, 4.45);
  outShaftGroup.add(lockNut);

  assembly.add(outShaftGroup);

  // --- G. 全尺寸 500cc 摩托车后轮总成 (严格 1:1 还原真实 160/60-R17 跑车胎与 17寸轮辋规格) ---
  wheelGroup = new THREE.Group();
  wheelGroup.position.set(POS_REAR_WHEEL_X, POS_REAR_WHEEL_Y, 0);

  // 160/60-R17 真实跑车真空胎剖面 (LatheGeometry 完整封闭多边形截面，双向过盈包裹轮辋轮唇，彻底消除任何视角缝隙与透视)
  // 点定义格式: Vector2(半径 R, 轮宽轴向 Z)
  const tireProfile = [
    // --- 右侧胎圈深入轮辋槽内与外侧紧密包裹 (Z < 0) ---
    new THREE.Vector2(7.75, -1.80), // 0: 右侧胎圈根部 (深埋于轮辋内槽)
    new THREE.Vector2(8.05, -2.35), // 1: 紧贴轮辋胎圈座内表面
    new THREE.Vector2(8.32, -2.65), // 2: 紧贴轮辋轮唇内侧过渡面
    new THREE.Vector2(8.62, -2.92), // 3: 胎圈外侧卡唇 (径向高出轮辋8.55，轴向覆盖-2.85，完全抱住轮辋右唇)
    new THREE.Vector2(9.05, -2.98), // 4: 胎侧下段过渡，牢牢贴覆并包裹轮唇外侧
    new THREE.Vector2(9.70, -2.96), // 5: 胎侧最宽处 (全宽 5.92 ≈ 163mm)
    new THREE.Vector2(10.35, -2.65),// 6: 胎肩下过渡
    new THREE.Vector2(10.85, -2.00),// 7: 胎肩大曲率弧
    new THREE.Vector2(11.18, -1.15),// 8: 胎冠倾角过渡
    new THREE.Vector2(TIRE_OUTER_RADIUS, 0.0), // 9: 胎冠中心最高点 (外径 624mm，与 C_WHEEL 同源)
    new THREE.Vector2(11.18, 1.15), // 10: 左侧胎冠倾角过渡
    new THREE.Vector2(10.85, 2.00), // 11: 左侧胎肩
    new THREE.Vector2(10.35, 2.65), // 12: 左侧胎肩下过渡
    new THREE.Vector2(9.70, 2.96),  // 13: 左侧胎侧最宽处 (Z > 0)
    new THREE.Vector2(9.05, 2.98),  // 14: 左侧胎侧下段过渡
    new THREE.Vector2(8.62, 2.92),  // 15: 左侧胎圈外侧卡唇 (完全抱住轮辋左唇)
    new THREE.Vector2(8.32, 2.65),  // 16: 紧贴轮辋轮唇内侧过渡面
    new THREE.Vector2(8.05, 2.35),  // 17: 紧贴轮辋胎圈座内表面
    new THREE.Vector2(7.75, 1.80),  // 18: 左侧胎圈根部 (深埋于轮辋内槽)
    // --- 内部闭合实体底线 (全线深埋于轮辋金属厚壁内部，形成完全封闭的橡胶实体，杜绝任何穿透透光) ---
    new THREE.Vector2(7.40, 1.20),  // 19: 左侧内槽嵌底
    new THREE.Vector2(7.28, 0.0),   // 20: 中央内槽嵌底 (半径7.28低于轮辋胎井7.35，形成坚实相交嵌入)
    new THREE.Vector2(7.40, -1.20), // 21: 右侧内槽嵌底
    new THREE.Vector2(7.75, -1.80)  // 22: [闭合点，严格等于点0] 完美闭合回到右侧胎圈根部！
  ];
  const tireGeo = new THREE.LatheGeometry(tireProfile, 64);
  tireGeo.rotateX(Math.PI / 2);

  // 物理弧长精确 UV 映射 (将 18 组跑车刀锋破水槽完美对齐映射至外露胎面，中央胎冠绝对居中，杜绝拉伸错位)
  {
    const pts = tireProfile;
    const numPts = pts.length; // 23
    const numSegs = 64;
    // 计算外露表面 (点 4 至 点 14) 沿面累计物理距离
    const dists = [0];
    let totalLen = 0;
    for (let i = 4; i < 14; i++) {
      const dr = pts[i + 1].x - pts[i].x;
      const dz = pts[i + 1].y - pts[i].y;
      totalLen += Math.sqrt(dr * dr + dz * dz);
      dists.push(totalLen);
    }
    const vTable = new Float32Array(numPts);
    for (let i = 0; i < numPts; i++) {
      if (i < 4) vTable[i] = 0.0;
      else if (i <= 14) vTable[i] = dists[i - 4] / totalLen;
      else vTable[i] = 1.0;
    }

    const uvAttr = tireGeo.attributes.uv;
    for (let s = 0; s <= numSegs; s++) {
      const u = s / numSegs;
      for (let p = 0; p < numPts; p++) {
        const idx = s * numPts + p;
        uvAttr.setXY(idx, u, vTable[p]);
      }
    }
    uvAttr.needsUpdate = true;
  }

  const tire = new THREE.Mesh(tireGeo, materials.rubber);
  tire.castShadow = true;
  tire.receiveShadow = false; // 轮胎表面不接收悬空外部部件的斜切生硬阴影与掠射角自阴影瑕疵，依靠 PBR 曲面法线漫反射与多角度环境补光展现饱满圆润的橡胶质感
  wheelGroup.add(tire);

  // 17 英寸高刚性轻量铝合金锻造实心轮辋 (首尾完全闭合实体，全宽 5.70，外翻轮唇外径 8.55，完全包裹扣合胎圈，彻底消除缝隙与单薄感)
  const rimPoints = [
    // --- 轮辋外表面（胎圈座与胎井） ---
    new THREE.Vector2(8.55, -2.85), // 0: 右侧外翻轮唇外顶 (R=8.55, Z=-2.85)
    new THREE.Vector2(8.38, -2.55), // 1: 右侧胎圈座外挡肩
    new THREE.Vector2(8.10, -2.30), // 2: 右侧胎圈座平整承托面
    new THREE.Vector2(7.98, -1.70), // 3: 右侧安全驼峰内坡
    new THREE.Vector2(7.45, -1.25), // 4: 右侧落深胎井下坡
    new THREE.Vector2(7.35, 0.0),   // 5: 轮辋中央落深胎井底面
    new THREE.Vector2(7.45, 1.25),  // 6: 左侧落深胎井下坡
    new THREE.Vector2(7.98, 1.70),  // 7: 左侧安全驼峰内坡
    new THREE.Vector2(8.10, 2.30),  // 8: 左侧胎圈座平整承托面
    new THREE.Vector2(8.38, 2.55),  // 9: 左侧胎圈座外挡肩
    new THREE.Vector2(8.55, 2.85),  // 10: 左侧外翻轮唇外顶 (R=8.55, Z=2.85)
    // --- 轮辋实体结构与内壁（封闭实心断面） ---
    new THREE.Vector2(7.85, 2.75),  // 11: 左侧轮辋实体侧端面
    new THREE.Vector2(7.10, 2.25),  // 12: 左侧轮辋内壁内角过渡
    new THREE.Vector2(7.00, 0.0),   // 13: 轮辋内壁中心（与轮辐强固结合）
    new THREE.Vector2(7.10, -2.25), // 14: 右侧轮辋内壁内角过渡
    new THREE.Vector2(7.85, -2.75), // 15: 右侧轮辋实体侧端面
    new THREE.Vector2(8.55, -2.85)  // 16: [闭合点，严格等于点0] 完美闭合右侧端面！
  ];
  const rimGeo = new THREE.LatheGeometry(rimPoints, 48);
  rimGeo.rotateX(Math.PI / 2);
  const rim = new THREE.Mesh(rimGeo, materials.wheelRim);
  rim.castShadow = true;
  rim.receiveShadow = false; // 轮辋内壁不接收远距离悬空外件的畸变硬阴影，保持纯净高级的金属锻造光泽与曲面光影
  wheelGroup.add(rim);

  const hubGeo = new THREE.CylinderGeometry(1.6, 1.6, 5.5, 24);
  hubGeo.rotateX(Math.PI / 2);
  const hubMesh = new THREE.Mesh(hubGeo, materials.wheelRim);
  wheelGroup.add(hubMesh);

  // 5 根高强度铝合金轮辐，自中心轮毂(R=1.6)强固延伸贯穿融入轮辋实体厚壁内表面(R=7.10)
  const spokeLen = 5.50;
  const spokeRadiusMid = 4.35;
  const sharedSpokeGeo = new THREE.BoxGeometry(0.75, spokeLen, 0.95);
  for (let s = 0; s < 5; s++) {
    const spokeAng = (s * Math.PI * 2) / 5;
    const spoke = new THREE.Mesh(sharedSpokeGeo, materials.wheelRim);
    spoke.position.set(
      Math.cos(spokeAng) * spokeRadiusMid,
      Math.sin(spokeAng) * spokeRadiusMid,
      0
    );
    spoke.rotation.z = spokeAng - Math.PI / 2;
    wheelGroup.add(spoke);
  }

  // 1. 后轮毂驱动侧一体式缓冲减震室 (Cush Drive Drum)
  // 纯正圆柱鼓体，彻底消除突兀锥台，外径与轮毂外圈无缝交接，完全契合真实机车缓冲毂
  const cushDrumGeo = new THREE.CylinderGeometry(2.72, 2.72, 1.45, 32);
  cushDrumGeo.rotateX(Math.PI / 2);
  const cushDrum = new THREE.Mesh(cushDrumGeo, materials.wheelRim);
  cushDrum.position.set(0, 0, 2.20); // Z: 1.475 ~ 2.925
  cushDrum.castShadow = true;
  wheelGroup.add(cushDrum);

  // 缓冲室外口防尘密封凸缘唇
  const cushLipGeo = new THREE.CylinderGeometry(2.82, 2.82, 0.10, 32);
  cushLipGeo.rotateX(Math.PI / 2);
  const cushLip = new THREE.Mesh(cushLipGeo, materials.wheelRim);
  cushLip.position.set(0, 0, 2.90);
  wheelGroup.add(cushLip);

  // 5 组缓冲鼓与轮毂辐条一体化加强筋
  const cushGussetGeo = new THREE.BoxGeometry(0.55, 1.25, 1.20);
  for (let s = 0; s < 5; s++) {
    const spokeAng = (s * Math.PI * 2) / 5;
    const gusset = new THREE.Mesh(cushGussetGeo, materials.wheelRim);
    gusset.position.set(
      Math.cos(spokeAng) * 2.10,
      Math.sin(spokeAng) * 2.10,
      1.35
    );
    gusset.rotation.z = spokeAng - Math.PI / 2;
    wheelGroup.add(gusset);
  }

  // 2. 链轮缓冲座总成 (Sprocket Carrier / Cush Drive Hub)
  // 精车高强度铝合金分体总成，插入缓冲室，向前提供平整精密的链轮法兰座
  sprocketCarrier = new THREE.Group();

  // 链轮座主圆柱筒体 (彻底杜绝任何奇怪的圆台与锥面过渡，保持纯正机加工圆柱台阶)
  const carrierBodyGeo = new THREE.CylinderGeometry(2.56, 2.56, 0.90, 32);
  carrierBodyGeo.rotateX(Math.PI / 2);
  const carrierBody = new THREE.Mesh(carrierBodyGeo, materials.aluminumMachined);
  carrierBody.position.set(0, 0, 3.37); // Z: 2.92 ~ 3.82
  carrierBody.castShadow = true;
  sprocketCarrier.add(carrierBody);

  // 链轮安装凸缘法兰盘 (精密垫撑大链盘内圈与螺栓圈)
  const carrierFlangeGeo = new THREE.CylinderGeometry(2.76, 2.76, 0.24, 32);
  carrierFlangeGeo.rotateX(Math.PI / 2);
  const carrierFlange = new THREE.Mesh(carrierFlangeGeo, materials.aluminumMachined);
  carrierFlange.position.set(0, 0, 3.94); // Z: 3.82 ~ 4.06 (前端面平齐贴合大链盘背面)
  carrierFlange.castShadow = false; // 阴影只落在不接收阴影的零件上，关闭以精简阴影 Pass
  sprocketCarrier.add(carrierFlange);

  // 6 组一体化法兰螺栓承托凸台 (凸出增强高扭矩承载感)
  const flangeBossGeo = new THREE.CylinderGeometry(0.40, 0.40, 0.26, 8);
  flangeBossGeo.rotateX(Math.PI / 2);
  for (let b = 0; b < 6; b++) {
    const ang = (b * Math.PI * 2) / 6;
    const bx = Math.cos(ang) * 2.22;
    const by = Math.sin(ang) * 2.22;
    const boss = new THREE.Mesh(flangeBossGeo, materials.aluminumMachined);
    boss.position.set(bx, by, 3.94);
    sprocketCarrier.add(boss);
  }

  // 链轮座中心轴承油封防尘盖
  const bearingSealGeo = new THREE.CylinderGeometry(1.08, 1.08, 0.16, 16);
  bearingSealGeo.rotateX(Math.PI / 2);
  const bearingSeal = new THREE.Mesh(bearingSealGeo, materials.aluminumMachined);
  bearingSeal.position.set(0, 0, 4.14);
  sprocketCarrier.add(bearingSeal);

  // 后轮轴左侧贯穿隔套/衬套 (Axle Collar / Spacer)
  // 自轴承座无缝穿透大链盘中心，紧密顶接左侧摇臂内侧端面 (Z=4.80)
  const axleSpacerGeo = new THREE.CylinderGeometry(0.68, 0.68, 0.70, 14);
  axleSpacerGeo.rotateX(Math.PI / 2);
  const axleSpacer = new THREE.Mesh(axleSpacerGeo, materials.steelShaft);
  axleSpacer.position.set(0, 0, 4.47); // Z: 4.12 ~ 4.82
  axleSpacer.castShadow = false; // 阴影只落在不接收阴影的零件上，关闭以精简阴影 Pass
  sprocketCarrier.add(axleSpacer);

  wheelGroup.add(sprocketCarrier);

  // 3. 48T 轻量化竞技大链盘 (赛车级六窗圆角轻量化镂空、6组法兰螺栓紧固、轻量化双色阶梯盘面)
  rearSprocketMesh = createLightweightRearSprocketMesh(
    Z_REAR_SPROCKET,
    R_REAR_SPROCKET,
    0.28,
    materials.chainSprocket,
    materials.steelShaft,
    materials.aluminumMachined
  );
  rearSprocketMesh.position.set(0, 0, CHAIN_PLANE_Z);
  wheelGroup.add(rearSprocketMesh);

  const brakeDisc = createBrakeDiscMesh(4.2, 0.18);
  brakeDisc.position.set(0, 0, -3.4);
  wheelGroup.add(brakeDisc);

  // 刹车盘安装座总成：轮毂(R=1.6) -> 锥形过渡鼓 -> 法兰盘 -> 6 组贯穿螺栓，
  // 将通风碟盘与轮毂/轮轴做实刚性连接，彻底消除碟盘悬空的中心空洞
  const discDrumGeo = new THREE.CylinderGeometry(1.62, 2.10, 0.65, 32); // 小端朝 +Z 接轮毂，大端朝 -Z 接法兰
  discDrumGeo.rotateX(Math.PI / 2);
  const discDrum = new THREE.Mesh(discDrumGeo, materials.aluminumMachined);
  discDrum.position.set(0, 0, -2.85); // Z: -3.175 ~ -2.525，覆盖并与轮毂端面(-2.75)接实
  discDrum.castShadow = true;
  wheelGroup.add(discDrum);

  const discFlangeGeo = new THREE.CylinderGeometry(2.35, 2.35, 0.16, 32);
  discFlangeGeo.rotateX(Math.PI / 2);
  const discFlange = new THREE.Mesh(discFlangeGeo, materials.aluminumMachined);
  discFlange.position.set(0, 0, -3.27); // Z: -3.35 ~ -3.19，紧贴并微压入碟盘内侧面(-3.29)
  discFlange.castShadow = false; // 阴影只落在不接收阴影的零件上，关闭以精简阴影 Pass
  wheelGroup.add(discFlange);

  // 6 组法兰螺栓：贯穿法兰盘与碟盘内圈，头部凸出于碟盘外端面(-3.51)，形成可见的紧固连接
  const discBoltGeo = new THREE.CylinderGeometry(0.19, 0.19, 0.44, 8);
  discBoltGeo.rotateX(Math.PI / 2);
  const discBoltHeadGeo = new THREE.CylinderGeometry(0.28, 0.28, 0.07, 6);
  discBoltHeadGeo.rotateX(Math.PI / 2);
  const discBoltRadius = 2.28; // 落在碟盘实体环面 2.016~2.508 之间，避开通风孔
  for (let b = 0; b < 6; b++) {
    const boltAng = (b * Math.PI * 2) / 6;
    const bx = Math.cos(boltAng) * discBoltRadius;
    const by = Math.sin(boltAng) * discBoltRadius;

    const bolt = new THREE.Mesh(discBoltGeo, materials.steelShaft);
    bolt.position.set(bx, by, -3.38); // Z: -3.60 ~ -3.16
    wheelGroup.add(bolt);

    const boltHead = new THREE.Mesh(discBoltHeadGeo, materials.steelShaft);
    boltHead.position.set(bx, by, -3.605); // Z: -3.64 ~ -3.57
    wheelGroup.add(boltHead);
  }

  // --- H. 摩托车铝合金后摇臂总成 (自适应精确后轴位置与固定穿心大轴) ---
  const swingarmGroup = new THREE.Group();
  const armMat = new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.85, roughness: 0.35 });

  // 现代跑车黄金适中悬挂工程布局：后摇臂枢轴距副轴前链轮轴心约 145mm (X轴间距 5.25)，
  // 枢轴高度相应匹配 5° 倾角平叉悬挂几何，距副轴大齿轮外缘留出充裕机匣壁厚与护罩安装空间，
  // 且在后轮上下跳动时链条张力变化极小，同时实现最佳防下蹲 (anti-squat) 动力学特性
  const PIVOT_DX_FROM_SUM = 5.25; // 枢轴距副轴中心 X 轴间距 (约 145mm)
  const pivotX = POS_SUM_X + PIVOT_DX_FROM_SUM; // 约 5.25
  // 枢轴高度位于前后链轮 5° 倾角基准连线上 (略低于副轴约 13mm，上下链条运行充裕避让)
  const pivotY = POS_SUM_Y - PIVOT_DX_FROM_SUM * Math.tan(CHAIN_INCLINE_ANGLE); // 约 4.79

  // 摇臂三维实体长度与三维倾斜中心
  const armLength = Math.hypot(POS_REAR_WHEEL_X - pivotX, POS_REAR_WHEEL_Y - pivotY);
  const armMidX = (pivotX + POS_REAR_WHEEL_X) / 2;
  const armMidY = (pivotY + POS_REAR_WHEEL_Y) / 2;
  const swingarmAngle = Math.atan2(POS_REAR_WHEEL_Y - pivotY, POS_REAR_WHEEL_X - pivotX);
  const armGeo = new THREE.BoxGeometry(armLength, 1.35, 1.0);

  const armZ = 5.3;
  const leftArm = new THREE.Mesh(armGeo, armMat);
  leftArm.position.set(armMidX, armMidY, armZ);
  leftArm.rotation.z = swingarmAngle;
  swingarmGroup.add(leftArm);

  const rightArm = new THREE.Mesh(armGeo, armMat);
  rightArm.position.set(armMidX, armMidY, -armZ);
  rightArm.rotation.z = swingarmAngle;
  swingarmGroup.add(rightArm);

  const pivotGeo = new THREE.CylinderGeometry(0.85, 0.85, armZ * 2 + 1.0, 16);
  pivotGeo.rotateX(Math.PI / 2);
  const pivot = new THREE.Mesh(pivotGeo, armMat);
  pivot.position.set(pivotX, pivotY, 0.0);
  swingarmGroup.add(pivot);

  const braceGeo = new THREE.BoxGeometry(1.6, 1.2, (armZ - 0.5) * 2);
  const brace = new THREE.Mesh(braceGeo, armMat);
  const braceX = pivotX + Math.cos(swingarmAngle) * 1.8;
  const braceY = pivotY + Math.sin(swingarmAngle) * 1.8;
  brace.position.set(braceX, braceY, 0.0);
  brace.rotation.z = swingarmAngle;
  swingarmGroup.add(brace);

  // 后轮固定穿心轴与左右锁紧螺母 (刚性支承于摇臂平叉，车轮在其上旋转)
  const rearAxleGeo = new THREE.CylinderGeometry(0.55, 0.55, 12.8, 14);
  rearAxleGeo.rotateX(Math.PI / 2);
  const rearAxle = new THREE.Mesh(rearAxleGeo, materials.steelShaft);
  rearAxle.position.set(POS_REAR_WHEEL_X, POS_REAR_WHEEL_Y, 0);
  swingarmGroup.add(rearAxle);

  const nutGeo = new THREE.CylinderGeometry(0.85, 0.85, 0.6, 6);
  nutGeo.rotateX(Math.PI / 2);
  const axleNut = new THREE.Mesh(nutGeo, materials.steelShaft);
  axleNut.position.set(POS_REAR_WHEEL_X, POS_REAR_WHEEL_Y, 6.35);
  swingarmGroup.add(axleNut);

  const axleHead = new THREE.Mesh(nutGeo, materials.steelShaft);
  axleHead.position.set(POS_REAR_WHEEL_X, POS_REAR_WHEEL_Y, -6.35);
  swingarmGroup.add(axleHead);

  assembly.add(swingarmGroup);
  assembly.add(wheelGroup);

  // --- I. 真实 520 滚子链条 (InstancedMesh 高性能实例化渲染，Draw Call 暴降 99%) ---
  chainPathGeom = computeChainGeometry();

  chainGroup = new THREE.Group();
  chainGroup.position.set(0, 0, CHAIN_PLANE_Z);

  getChainGeometries();
  instancedOuterPlates = new THREE.InstancedMesh(sharedChainPlateGeo, materials.chainOuter, 120);
  instancedInnerPlates = new THREE.InstancedMesh(sharedChainPlateGeo, materials.chainInner, 120);
  instancedRollers = new THREE.InstancedMesh(sharedChainRollerGeo, materials.chainPin, 120);
  instancedPins = new THREE.InstancedMesh(sharedChainPinOuterGeo, materials.chainPin, 120);

  // r128 的 Frustum.intersectsObject 仅按「基础几何包围球 × matrixWorld」剔除，不识别实例矩阵：
  // 链板基础几何包围球半径仅约 0.36 且锚在 chainGroup 原点，一旦该点离开视锥
  // (如推近观察后轮链盘啮合时)，整条 120 节链条会被误判为不可见而整体消失。
  // 链条实例本就应始终参与渲染，直接关闭视锥剔除 (Draw Call 数量不受影响)。
  instancedOuterPlates.frustumCulled = false;
  instancedInnerPlates.frustumCulled = false;
  instancedRollers.frustumCulled = false;
  instancedPins.frustumCulled = false;

  chainGroup.add(instancedOuterPlates);
  chainGroup.add(instancedInnerPlates);
  chainGroup.add(instancedRollers);
  chainGroup.add(instancedPins);

  // 轻量化高响应度射线检测代理 (仅约 380 个低阶三角面，代替对 120 组链节、数百个 Extrude 齿形零件的深度递归遍历)
  chainHitProxy = createChainHitProxy(chainPathGeom);
  chainGroup.add(chainHitProxy);

  assembly.add(chainGroup);

  // --- 全套齿轮解析相位精密对齐 ---
  // 齿形几何规律：齿顶中心位于 0.34 * step，齿槽底中心位于 0.84 * step (-0.16 * step)

  // 1. 齿圈外齿 (60T) 与 副轴汇总大齿轮 (81T) 空间切向基准
  const phi_ring_to_sum = Math.atan2(POS_SUM_Y - POS_PSD_Y, POS_SUM_X - POS_PSD_X);
  const step_ring_ext = (Math.PI * 2) / Z_RING_EXT;
  const step_sum = (Math.PI * 2) / Z_SUM_GEAR;
  initialPhase.ring = phi_ring_to_sum - 0.34 * step_ring_ext;
  initialPhase.sumShaft = (phi_ring_to_sum + Math.PI) - 0.84 * step_sum;

  // 2. 行星排内部 (48T内齿圈、行星架、15T行星轮、18T太阳轮) 严格闭环对齐
  const step_ring_int = (Math.PI * 2) / Z_RING_INT;
  const step_sun = (Math.PI * 2) / Z_SUN;
  const step_planet = (Math.PI * 2) / Z_PLANET;

  // 行星架转角与齿圈内齿 (齿顶 0.34*step) 几何相位严格锁死绑定：
  // 行星轮朝向齿圈一侧为齿槽(0.84)，需齿圈内齿齿顶(0.34)精确嵌入该齿槽方能正确啮合
  initialPhase.carrier = initialPhase.ring + 0.34 * step_ring_int;

  // 太阳轮转角严格以行星架空间角度为参考基准，确保三颗行星轮连线上太阳轮均为齿槽
  initialPhase.sun = initialPhase.carrier - 0.84 * step_sun;

  // 行星轮朝向太阳轮处呈齿顶 (0.34*step_planet)，另一侧(朝向齿圈)则呈齿槽(0.84*step_planet)，
  // 恰好承接上一步使齿圈内齿顶(0.34)精确嵌入：太阳轮-行星轮、齿圈-行星轮内外双向齿形闭环对齐
  planetMeshes.forEach(p => {
    initialPhase.planets[p.index] = (p.angleOffset + Math.PI) - 0.34 * step_planet;
  });

  // 3. 曲轴主动齿轮 (48T) 与 行星架输入大齿轮 (69T) 互补齿位严密对齐 (齿顶0.34与齿槽0.84互补闭环)
  const phi_carrier_to_ice = Math.atan2(POS_ICE_Y - POS_PSD_Y, POS_ICE_X - POS_PSD_X);
  const step_ice = (Math.PI * 2) / Z_ICE;
  const step_carrier_in = (Math.PI * 2) / Z_CARRIER_IN;
  let angleOnCarrierIn = (phi_carrier_to_ice - initialPhase.carrier) % step_carrier_in;
  if (angleOnCarrierIn < 0) angleOnCarrierIn += step_carrier_in;
  const u_carrier_in = angleOnCarrierIn / step_carrier_in;
  let u_ice = (1.18 - u_carrier_in) % 1.0;
  if (u_ice < 0) u_ice += 1.0;
  initialPhase.ice = (phi_carrier_to_ice + Math.PI) - u_ice * step_ice;

  // 4. MG2 小齿轮 (27T) 与 副轴大齿轮 (81T) 互补齿位严密对齐
  const phi_sum_to_mg2 = Math.atan2(POS_MG2_Y - POS_SUM_Y, POS_MG2_X - POS_SUM_X);
  const step_mg2 = (Math.PI * 2) / Z_MG2_PINION;
  let sumToothAngleAtMg2 = (phi_sum_to_mg2 - initialPhase.sumShaft) % step_sum;
  if (sumToothAngleAtMg2 < 0) sumToothAngleAtMg2 += step_sum;
  const u_sum = sumToothAngleAtMg2 / step_sum;
  let u_mg2 = (1.18 - u_sum) % 1.0;
  if (u_mg2 < 0) u_mg2 += 1.0;
  initialPhase.mg2 = (phi_sum_to_mg2 + Math.PI) - u_mg2 * step_mg2;

  // 应用初始咬合解析相位
  icePrimaryGear.rotation.z = initialPhase.ice;
  carrierAssembly.rotation.z = initialPhase.carrier;
  ringGearMesh.rotation.z = initialPhase.ring;
  outShaftGroup.rotation.z = initialPhase.sumShaft;
  mg2Pinion.rotation.z = initialPhase.mg2;
  sunGear.rotation.z = initialPhase.sun;
  planetMeshes.forEach(p => {
    p.mesh.rotation.z = initialPhase.planets[p.index];
  });

  // 5. 后轮大链盘与链条下切点初始咬合解析相位精密锁死
  const s_rear_entry = chainPathGeom.topLen + chainPathGeom.arcFront + chainPathGeom.botLen;
  const step_rear = (Math.PI * 2) / Z_REAR_SPROCKET;
  const phaseAlignOffset = computeChainPhaseAlignOffset(chainPathGeom);

  initialPhase.rearSprocket = chainPathGeom.aBot + (phaseAlignOffset - s_rear_entry) / R_REAR_SPROCKET - 0.34 * step_rear;
  if (rearSprocketMesh) {
    rearSprocketMesh.rotation.z = initialPhase.rearSprocket;
  }
  if (sprocketCarrier) {
    sprocketCarrier.rotation.z = initialPhase.rearSprocket;
  }

  // 交互部件元数据（精简核心参数与传动关系）
  interactiveMeshes.push(
    { mesh: icePrimaryGear, title: "曲轴输出齿轮 (48T)", desc: "48T，初级驱动行星架输入大齿轮" },
    { mesh: iceGroup, title: "500cc 发动机 (ICE)", desc: "并列双缸 DOHC 水冷发动机 (499cc)" },
    { mesh: carrierInputGear, title: "行星架输入大齿轮 (69T)", desc: "69T，初级减速比 1.44，直联行星架" },
    { mesh: outerFlange, title: "行星架承托挡板", desc: "刚性夹持 3 个 15T 行星轮" },
    { mesh: sunGear, title: "行星排太阳轮 (18T)", desc: "18T (m=0.078)，直连 MG1 进行调速分流" },
    { mesh: ringGearMesh, title: "双齿齿圈 (内48T/外60T)", desc: "内齿咬合行星轮，外齿啮合副轴大齿轮" },
    { mesh: mg1Housing, title: "MG1 电机 (调速/发电)", desc: "同轴直连太阳轮，实现 e-CVT 调速" },
    { mesh: mg2Housing, title: "MG2 主驱动电机", desc: "大扭矩主驱电机，直驱副轴" },
    { mesh: mg2Pinion, title: "MG2 驱动齿轮 (27T)", desc: "27T (m=0.08)，减速比 3.00 驱动副轴" },
    { mesh: sumGear, title: "副轴汇总大齿轮 (81T)", desc: "81T (m=0.08)，汇聚齿圈与 MG2 动力" },
    { mesh: frontSprocket, title: "终传小链轮 (15T)", desc: "15T，与后链盘构成 3.20 终传比" },
    { mesh: chainHitProxy, title: "520 滚子链条 (120节)", desc: "标准 520 规格，传递终传动力" },
    { mesh: rearSprocketMesh, title: "后轮轻量化竞技大链盘 (48T)", desc: "48T，赛车级六窗圆角轻量化镂空减重设计，驱动后轮" },
    { mesh: sprocketCarrier, title: "后轮链轮缓冲座 (Cush Drive)", desc: "内置橡胶阻尼缓冲结构、刚性承载法兰与轮轴衬套" },
    { mesh: rearAxle, title: "后轮穿心轴", desc: "高强度合金轴，刚性支承后轮" },
    { mesh: wheelGroup, title: "160/60-R17 后轮总成", desc: "17寸铝合金轮辋与跑车宽胎" },
    { mesh: swingarmGroup, title: "铝合金后摇臂", desc: "双臂后悬架，5°防下蹲倾角" }
  );
  planetMeshes.forEach((p, idx) => {
    interactiveMeshes.unshift({ mesh: p.mesh, title: `行星轮 #${idx + 1} (15T)`, desc: "15T (m=0.078)，公转自转分流动力" });
  });

  // 爆炸图设置（行星排与电机各层分解展示，链轮与链条保持位置不动）
  // 太阳轮与 MG1 电机为同轴刚性直连，分解位移必须完全一致，始终保持套在 MG1 电机轴上
  const EXPLODE_MG1_DELTA = -10;
  partsToExplode.push(
    { group: carrierAssembly, axis: 'z', delta: 12 },
    { group: ringGearMesh, axis: 'z', delta: 6 },
    { group: mg1Group, axis: 'z', delta: EXPLODE_MG1_DELTA },
    { group: sunGear, axis: 'z', delta: EXPLODE_MG1_DELTA },
    { group: mg2Group, axis: 'y', delta: 6 }
  );
  partsToExplode.forEach(item => {
    item.origPos = item.group.position.clone();
  });

  // 初始化运动学并渲染首次 UI
  currentKine = calculateKinematics(currentSpeed, currentIceRpm);
  updateUI(currentKine, currentSpeed, currentIceRpm);

  setupInteractions();
  window.addEventListener('resize', onWindowResize, false);

  initPerformanceGovernor();
  animate();
}

// 复用变换矩阵与矢量，杜绝每帧 GC 垃圾回收
const _chainDummyMatrix = new THREE.Matrix4();
const _chainDummyPos = new THREE.Vector3();
const _chainDummyQuat = new THREE.Quaternion();
const _chainDummyScale = new THREE.Vector3(1, 1, 1);
const _chainAxisZ = new THREE.Vector3(0, 0, 1);

let _lastChainDistance = NaN;

function updateChainLinks(distanceTraveled) {
  if (!chainPathGeom || !instancedOuterPlates) return;
  // 链条静止时（车速为 0 / 副轴停转）跳过 120 节的矩阵重算与 4 组实例缓冲上传
  if (distanceTraveled === _lastChainDistance) return;
  _lastChainDistance = distanceTraveled;
  const g = chainPathGeom;

  // 链条与小链轮齿槽完全居中闭环解析 (与初始相位对齐共用 computeChainPhaseAlignOffset，保证单一事实来源)
  const phaseAlignOffset = computeChainPhaseAlignOffset(g);

  const halfPitch = CHAIN_PITCH / 2;
  const outerZ = 0.72 / 2; // 0.36
  const innerZ = 0.46 / 2; // 0.23

  for (let k = 0; k < NUM_CHAIN_LINKS; k++) {
    // 严格以 CHAIN_PITCH 为物理间距 (g.totalLen === NUM_CHAIN_LINKS * CHAIN_PITCH 严丝合缝)
    const nominalOffset = k * CHAIN_PITCH;
    let s = (nominalOffset + distanceTraveled + phaseAlignOffset) % g.totalLen;
    if (s < 0) s += g.totalLen;

    let px = 0, py = 0, rotZ = 0;

    // 段 1: 上公切线（后轮切点向小链轮切点）
    if (s < g.topLen) {
      const frac = s / g.topLen;
      px = g.xTopStart + frac * (g.xTopEnd - g.xTopStart);
      py = g.yTopStart + frac * (g.yTopEnd - g.yTopStart);
      rotZ = g.rotTop;
    }
    // 段 2: 小链轮外包圆弧（从 aTop 逆时针扫过 PI - 2*alpha 至 aBot）
    else if (s < g.topLen + g.arcFront) {
      const frac = (s - g.topLen) / g.arcFront;
      const currentAng = g.aTop + frac * (Math.PI - 2 * g.alpha);
      px = g.x1 + Math.cos(currentAng) * g.r1;
      py = g.y1 + Math.sin(currentAng) * g.r1;
      rotZ = currentAng + Math.PI / 2;
    }
    // 段 3: 下公切线（小链轮切点向后轮切点）
    else if (s < g.topLen + g.arcFront + g.botLen) {
      const frac = (s - g.topLen - g.arcFront) / g.botLen;
      px = g.xBotStart + frac * (g.xBotEnd - g.xBotStart);
      py = g.yBotStart + frac * (g.yBotEnd - g.yBotStart);
      rotZ = g.rotBot;
    }
    // 段 4: 后轮大链盘外包圆弧（从 aBot 逆时针扫过 PI + 2*alpha 至 aTop）
    else {
      const frac = (s - g.topLen - g.arcFront - g.botLen) / g.arcRear;
      const currentAng = g.aBot + frac * (Math.PI + 2 * g.alpha);
      px = g.x2 + Math.cos(currentAng) * g.r2;
      py = g.y2 + Math.sin(currentAng) * g.r2;
      rotZ = currentAng + Math.PI / 2;
    }

    _chainDummyQuat.setFromAxisAngle(_chainAxisZ, rotZ);
    const cosR = Math.cos(rotZ);
    const sinR = Math.sin(rotZ);

    // 1. 滚子与销轴 (位于局部 -halfPitch 处)
    _chainDummyPos.set(px - halfPitch * cosR, py - halfPitch * sinR, 0);
    _chainDummyMatrix.compose(_chainDummyPos, _chainDummyQuat, _chainDummyScale);
    instancedRollers.setMatrixAt(k, _chainDummyMatrix);
    instancedPins.setMatrixAt(k, _chainDummyMatrix);

    // 2. 链板：每个链节只挂一副链板 —— 偶数节用外链板、奇数节用内链板（二者互斥，非叠加）
    //    该副的两片分别占用本类型实例数组的相邻两个槽位：120 节 = 60 外链节 + 60 内链节 = 240 片，符合真实链条
    if (k % 2 === 0) {
      // 外链节：使用外链板 (两片)
      _chainDummyPos.set(px, py, outerZ);
      _chainDummyMatrix.compose(_chainDummyPos, _chainDummyQuat, _chainDummyScale);
      instancedOuterPlates.setMatrixAt(k, _chainDummyMatrix);

      _chainDummyPos.set(px, py, -outerZ);
      _chainDummyMatrix.compose(_chainDummyPos, _chainDummyQuat, _chainDummyScale);
      instancedOuterPlates.setMatrixAt(k + 1, _chainDummyMatrix);
    } else {
      // 内链节：使用内链板 (两片)
      _chainDummyPos.set(px, py, innerZ);
      _chainDummyMatrix.compose(_chainDummyPos, _chainDummyQuat, _chainDummyScale);
      instancedInnerPlates.setMatrixAt(k - 1, _chainDummyMatrix);

      _chainDummyPos.set(px, py, -innerZ);
      _chainDummyMatrix.compose(_chainDummyPos, _chainDummyQuat, _chainDummyScale);
      instancedInnerPlates.setMatrixAt(k, _chainDummyMatrix);
    }
  }

  instancedOuterPlates.instanceMatrix.needsUpdate = true;
  instancedInnerPlates.instanceMatrix.needsUpdate = true;
  instancedRollers.instanceMatrix.needsUpdate = true;
  instancedPins.instanceMatrix.needsUpdate = true;
}

// 仅在滑块输入或初始化时更新 DOM，避免 60fps~144fps 频繁重排
function updateUI(kine, speedKmh, iceRpm) {
  if (!kine) return;
  document.getElementById('lbl-speed').innerText = Math.round(speedKmh);
  document.getElementById('lbl-ice').innerText = Math.round(iceRpm);

  document.getElementById('val-mg1-rpm').innerText = Math.round(kine.mg1Rpm);
  document.getElementById('val-mg2-rpm').innerText = Math.round(kine.mg2Rpm);
}

let raycastPending = false;
let cachedMouseX = 0, cachedMouseY = 0;
let raycaster = null;
let mouse = null;
let tooltip = null;
let tooltipTitle = null;
let tooltipDesc = null;
let cachedHitCandidates = null;
let isAdjustingSliders = false;

// 判断指针是否被上层 UI（如车速/转速调节面板、控制栏等）遮挡，防止射线穿透到背后的 3D 摩托车零件
function isPointerBlockedByUI(clientX, clientY, target) {
  // 1. 事件目标检查：若目标不是 3D 画布本身，且属于面板或控件
  if (target && target !== renderer?.domElement) {
    if (target.closest && target.closest('footer, header, .glass-panel, input, button, label')) {
      return true;
    }
  }
  // 2. 坐标点顶层元素检查：防止拖拽或快速划过时 target 判定滞后，确保绝对遮挡
  if (clientX !== undefined && clientY !== undefined && typeof document.elementFromPoint === 'function') {
    const el = document.elementFromPoint(clientX, clientY);
    if (el && el !== renderer?.domElement && el !== document.body && el.id !== 'canvas-container') {
      if (el.closest && el.closest('footer, header, .glass-panel, input, button, label')) {
        return true;
      }
    }
  }
  return false;
}

function performRaycast() {
  if (!raycaster || !mouse || !tooltip || !cachedHitCandidates) return;
  // 若正在调节滑块或鼠标指针在 UI 面板（如两个调节面板）上方，面板完全遮挡后方的摩托车，不触发悬浮框
  if (isAdjustingSliders || isPointerBlockedByUI(cachedMouseX, cachedMouseY)) {
    tooltip.style.opacity = '0';
    return;
  }
  raycaster.setFromCamera(mouse, camera);
  const intersects = raycaster.intersectObjects(cachedHitCandidates, true);

  if (intersects.length > 0) {
    const hitObj = intersects[0].object;
    const found = interactiveMeshes.find(item => item.mesh === hitObj || isDescendant(item.mesh, hitObj));
    if (found) {
      tooltipTitle.innerText = found.title;
      tooltipDesc.innerText = found.desc;

      // 视口边界夹紧，避免边缘溢出
      const tipW = 240;
      const tipH = 75;
      const clampedX = Math.max(tipW / 2 + 12, Math.min(window.innerWidth - tipW / 2 - 12, cachedMouseX));
      const clampedY = Math.max(tipH + 12, Math.min(window.innerHeight - 12, cachedMouseY));

      tooltip.style.left = `${clampedX}px`;
      tooltip.style.top = `${clampedY}px`;
      tooltip.style.opacity = '1';
      return;
    }
  }
  tooltip.style.opacity = '0';
}

function setupInteractions() {
  raycaster = new THREE.Raycaster();
  mouse = new THREE.Vector2();
  tooltip = document.getElementById('tooltip');
  tooltipTitle = document.getElementById('tooltip-title');
  tooltipDesc = document.getElementById('tooltip-desc');
  cachedHitCandidates = interactiveMeshes.map(item => item.mesh);

  // 触摸端轻点拾取：按下与抬起的位移/耗时都在阈值内才判定为 tap，避免拖拽视角误触发
  const TAP_MAX_MOVE = 12; // px
  const TAP_MAX_MS = 600;
  let tapPointerId = null;
  let tapStartX = 0, tapStartY = 0, tapStartTs = 0;
  let tapHideTimer = null;

  function hideTooltip() {
    if (tooltip) tooltip.style.opacity = '0';
    raycastPending = false;
  }

  function clearTapHideTimer() {
    if (tapHideTimer !== null) {
      clearTimeout(tapHideTimer);
      tapHideTimer = null;
    }
  }

  // 节流鼠标与指针移动，将射线计算转移到渲染帧中
  function onPointerMove(e) {
    // 触屏没有 hover 语义：移动阶段不拾取，交给 pointerup 的轻点判定
    if (e.pointerType === 'touch') return;
    clearTapHideTimer();

    // 正在调节滑块或悬停在两个调节面板等 UI 遮挡层上方时，完全阻断射线，遮挡后方摩托车并隐藏提示框
    if (isAdjustingSliders || isPointerBlockedByUI(e.clientX, e.clientY, e.target)) {
      hideTooltip();
      return;
    }

    cachedMouseX = e.clientX;
    cachedMouseY = e.clientY;
    mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
    raycastPending = true;
  }

  function onPointerDown(e) {
    if (e.pointerType !== 'touch' && e.pointerType !== 'pen') return;
    // 只有落在 3D 画布上的轻点才参与拾取，避免点按钮/拖滑块时误弹零件提示
    if (!renderer || e.target !== renderer.domElement) return;
    tapPointerId = e.pointerId;
    tapStartX = e.clientX;
    tapStartY = e.clientY;
    tapStartTs = performance.now();
  }

  // 触屏轻点：立即解算一次射线，并让提示停留片刻后自动淡出
  function onPointerUp(e) {
    if (tapPointerId === null || e.pointerId !== tapPointerId) return;
    tapPointerId = null;
    const moved = Math.hypot(e.clientX - tapStartX, e.clientY - tapStartY);
    if (moved > TAP_MAX_MOVE || performance.now() - tapStartTs > TAP_MAX_MS) return; // 视为拖拽视角

    cachedMouseX = e.clientX;
    cachedMouseY = e.clientY;
    mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
    performRaycast();

    clearTapHideTimer();
    tapHideTimer = setTimeout(hideTooltip, 2600);
  }

  window.addEventListener('pointermove', onPointerMove, { passive: true });
  window.addEventListener('pointerdown', onPointerDown, { passive: true });
  window.addEventListener('pointerup', onPointerUp, { passive: true });
  window.addEventListener('pointercancel', () => { tapPointerId = null; }, { passive: true });
  window.addEventListener('pointerleave', hideTooltip);
  window.addEventListener('blur', hideTooltip);
  if (controls) {
    controls.addEventListener('start', () => {
      hideTooltip();
      // 用户手动接管相机 (拖拽/滚轮/触摸均会派发 start)：立即中止一键运镜动画，
      // 避免脚本 lerp 与用户输入相互抢夺相机控制权
      cancelCameraAnimation();
    });
  }

  const speedSlider = document.getElementById('slider-speed');
  const iceSlider = document.getElementById('slider-ice');

  function startSliderAdjust() {
    isAdjustingSliders = true;
    hideTooltip();
  }
  function stopSliderAdjust() {
    isAdjustingSliders = false;
  }

  [speedSlider, iceSlider].forEach(slider => {
    if (!slider) return;
    const isSpeedSlider = slider === speedSlider;
    slider.addEventListener('pointerdown', startSliderAdjust);
    slider.addEventListener('mousedown', startSliderAdjust);
    slider.addEventListener('touchstart', startSliderAdjust, { passive: true });
    // 单个 input 监听内一次完成：阻断射线拾取、同步滑块状态、刷新运动学解算与 UI
    slider.addEventListener('input', (e) => {
      isAdjustingSliders = true;
      hideTooltip();
      if (isSpeedSlider) currentSpeed = parseFloat(e.target.value);
      else currentIceRpm = parseFloat(e.target.value);
      currentKine = calculateKinematics(currentSpeed, currentIceRpm);
      updateUI(currentKine, currentSpeed, currentIceRpm);
    });
    slider.addEventListener('change', stopSliderAdjust);
  });

  window.addEventListener('pointerup', stopSliderAdjust);
  window.addEventListener('mouseup', stopSliderAdjust);
  window.addEventListener('touchend', stopSliderAdjust);
  window.addEventListener('pointercancel', stopSliderAdjust);

  // 当鼠标指针滑入底部调节面板或顶部控制面板时，立即隐藏说明框，阻止穿透后方模型
  const bottomPanel = document.querySelector('footer');
  if (bottomPanel) {
    bottomPanel.addEventListener('pointerenter', hideTooltip);
    bottomPanel.addEventListener('pointerover', hideTooltip);
  }
  const topPanel = document.querySelector('header');
  if (topPanel) {
    topPanel.addEventListener('pointerenter', hideTooltip);
    topPanel.addEventListener('pointerover', hideTooltip);
  }

  const btnViewLeft = document.getElementById('btn-view-left');
  const btnViewTop = document.getElementById('btn-view-top');
  const btnViewIso = document.getElementById('btn-view-iso');
  const viewBtns = [btnViewLeft, btnViewTop, btnViewIso];

  function setActiveViewBtn(activeBtn) {
    viewBtns.forEach(btn => {
      if (btn === activeBtn) {
        btn.className = "px-3 py-1.5 text-xs rounded-xl bg-sky-600/30 text-sky-300 transition font-medium border border-sky-500/40";
      } else {
        btn.className = "px-3 py-1.5 text-xs rounded-xl bg-slate-800/80 hover:bg-sky-600/40 text-slate-200 transition font-medium border border-slate-700/50";
      }
    });
  }

  btnViewLeft.onclick = () => {
    setActiveViewBtn(btnViewLeft);
    moveCameraTo(new THREE.Vector3(8.5, 4.2, 45), new THREE.Vector3(8.5, 4.2, 0));
  };
  btnViewTop.onclick = () => {
    setActiveViewBtn(btnViewTop);
    moveCameraTo(new THREE.Vector3(8.5, 48, 0.1), new THREE.Vector3(8.5, 4.2, 0));
  };
  btnViewIso.onclick = () => {
    setActiveViewBtn(btnViewIso);
    moveCameraTo(new THREE.Vector3(25.5, 20, 36), new THREE.Vector3(8.5, 4.2, 0));
  };

  const btnExplode = document.getElementById('btn-explode');
  btnExplode.onclick = () => {
    isExploded = !isExploded;
    btnExplode.innerText = isExploded ? "复原总成" : "爆炸分解";
    btnExplode.className = isExploded
      ? "px-3 py-1.5 text-xs rounded-xl bg-amber-500 text-slate-950 font-bold transition shadow-lg border border-transparent"
      : "px-3 py-1.5 text-xs rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 transition font-medium border border-amber-500/30";
  };
}

let currentCameraAnimId = null;

// 取消进行中的一键运镜动画 (用户交互接管或再次触发运镜时调用)
function cancelCameraAnimation() {
  if (currentCameraAnimId) {
    cancelAnimationFrame(currentCameraAnimId);
    currentCameraAnimId = null;
  }
}

function moveCameraTo(pos, target) {
  if (camera.position.distanceTo(pos) < 0.05 && controls.target.distanceTo(target) < 0.05) {
    return;
  }
  cancelCameraAnimation();
  const startPos = camera.position.clone();
  const startTarget = controls.target.clone();
  const duration = 600;
  const startTime = performance.now();

  function stepCamera(now) {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1.0);
    const ease = 0.5 - Math.cos(progress * Math.PI) / 2;

    camera.position.lerpVectors(startPos, pos, ease);
    controls.target.lerpVectors(startTarget, target, ease);
    controls.update();

    if (progress < 1.0) {
      currentCameraAnimId = requestAnimationFrame(stepCamera);
    } else {
      currentCameraAnimId = null;
    }
  }
  currentCameraAnimId = requestAnimationFrame(stepCamera);
}

// 根据屏幕宽度与宽高比自动等比自适应缩放整个 3D 动力学模型视图
let prevBaseScale = null;

function calculateBaseScale(w, h) {
  const aspect = w / h;
  const BASE_WIDTH = 1440;
  let scale = 1.0;
  if (w < BASE_WIDTH) {
    scale = Math.pow(w / BASE_WIDTH, 0.72);
  } else {
    scale = Math.min(1.15, 1.0 + (w - BASE_WIDTH) * 0.0001);
  }
  if (aspect < 1.45) {
    const aspectFactor = Math.max(0.65, aspect / 1.45);
    scale *= aspectFactor;
  }
  return Math.max(0.38, Math.min(1.18, scale));
}

function updateResponsiveScale() {
  if (!camera) return;
  const { w, h } = getViewportSize();
  const aspect = w / h;

  const newBaseScale = calculateBaseScale(w, h);

  if (prevBaseScale === null) {
    // 首次载入初始化基准缩放
    camera.zoom = newBaseScale;
    prevBaseScale = newBaseScale;
  } else {
    // 视口尺寸变化时按基准比例缩放，完整保留用户交互中通过鼠标滚轮自定义的缩放倍率
    const scaleRatio = newBaseScale / prevBaseScale;
    camera.zoom *= scaleRatio;
    prevBaseScale = newBaseScale;
  }

  camera.aspect = aspect;
  camera.updateProjectionMatrix();

  if (controls) {
    controls.zoom0 = camera.zoom;
  }
}

function onWindowResize() {
  const { w, h } = getViewportSize();

  updateResponsiveScale();

  if (renderer) {
    // 保持当前性能档位的分辨率缩放系数，避免 resize 把降档效果冲掉
    renderer.setPixelRatio(getBasePixelRatio() * perf.resScale);
    renderer.setSize(w, h);
    perf.forceRender = true;

    // 视口尺寸改变了像素填充量，此前"某档位带不动"的结论不再成立。
    // 清空限制重新评估（档位本身保持不变，不会跳变）。
    perf.autoMinTier = 0;
    perf.downgradeLockedUntil = 0;
    perf.badWindows = 0;
    perf.goodWindows = 0;
    perf.resAdjustUntil = 0;
    perf.cooldownUntil = performance.now() + 1500;
  }
}

/* ==========================================================================
 * 自适应性能调节器 (Adaptive Performance Governor)
 * 思路：实测 198 个 Mesh / 约 12 万三角面 / 5 盏灯，CPU 每帧仅约 0.1ms，
 * 瓶颈在 GPU：4 盏方向光的 PBR 片元计算 + MSAA + 高 DPR 填充 + 阴影 Pass。
 * 高档位保留完整光照，低档位逐级削减 MSAA / DPR / 补光 / 凹凸贴图 / 阴影，
 * 这些开关参与着色器编译，只在跨档位时统一重编译一次材质。
 * 分辨率则在档位内闭环微调（resFloor~resCeil）：优先把省下的填充率余量换成清晰度，
 * 只有降到下限仍掉帧才降档，避免开关反复重编译。
 * ========================================================================== */

const QUALITY_TIERS = [
  // 档位 0：满画质（原始设定，4 盏方向光 + MSAA + 软阴影 + 凹凸贴图）
  {
    label: '高画质', resScale: 1.00, resFloor: 1.00, resCeil: 1.00, maxPixelRatio: 2, fpsCap: 0,
    shadowSize: 2048, shadowInterval: 1, softShadow: true, shadows: true,
    msaa: true, fillLights: 3, bumpMap: true, anisotropy: 8
  },
  // 档位 1：分辨率轻微下调，阴影隔帧刷新 + 半精度
  {
    label: '均衡', resScale: 0.95, resFloor: 0.85, resCeil: 1.00, maxPixelRatio: 1.5, fpsCap: 0,
    shadowSize: 1024, shadowInterval: 2, softShadow: true, shadows: true,
    msaa: true, fillLights: 3, bumpMap: true, anisotropy: 4
  },
  // 档位 2：关闭 MSAA/毛玻璃/凹凸贴图，只留 1 盏补光（方向光 4→2）
  {
    label: '流畅', resScale: 0.90, resFloor: 0.70, resCeil: 1.15, maxPixelRatio: 1.25, fpsCap: 60,
    shadowSize: 512, shadowInterval: 4, softShadow: false, shadows: true,
    msaa: false, fillLights: 1, bumpMap: false, anisotropy: 1
  },
  // 档位 3：最低负载，彻底关闭阴影 Pass 与全部补光（方向光 4→1）
  // resCeil > 1 可在无 MSAA 时提供轻度超采样，兼作边缘抗锯齿
  {
    label: '极简', resScale: 0.85, resFloor: 0.60, resCeil: 1.15, maxPixelRatio: 1, fpsCap: 60,
    shadowSize: 512, shadowInterval: 4, softShadow: false, shadows: false,
    msaa: false, fillLights: 0, bumpMap: false, anisotropy: 1
  }
];

const perf = {
  tier: 0,
  locked: false,        // 由 URL ?q= 手动锁定
  resScale: 1,
  resFloor: 1,
  resCeil: 1,
  resAdjustUntil: 0,   // 分辨率微调冷却，避免频繁重建 framebuffer
  maxPixelRatio: 2,
  fpsCap: 0,
  shadowInterval: 1,
  frameId: 0,
  fps: 60,
  windowStart: 0,
  framesInWindow: 0,
  windowDirty: false,  // 本采样窗口内出现过主动跳帧
  badWindows: 0,
  goodWindows: 0,
  cooldownUntil: 0,
  lastRenderTs: 0,
  paused: false,
  forceRender: false,
  controlsDirtyUntil: 0,
  verifyPending: false,
  verifyBaseline: 0,
  downgradeLockedUntil: 0, // 降档收益不足时的限时冷却（不再是永久锁死）
  autoMinTier: 0,       // 已被证实"带不动"的最高画质档位，自动升档不得越界
  refreshRate: 60,      // 由 rAF 间隔估计的屏幕刷新率，用于归一化掉帧阈值
  rafLastTs: 0,
  rafGaps: []
};

function getViewportSize() {
  const container = document.getElementById('canvas-container');
  return {
    w: container ? (container.clientWidth || window.innerWidth) : window.innerWidth,
    h: container ? (container.clientHeight || window.innerHeight) : window.innerHeight
  };
}

function getBasePixelRatio() {
  // 高 DPI 屏上的低配机器必须限制 DPR，否则 resScale 的降档效果会被 2x DPR 抵消
  return Math.min(window.devicePixelRatio || 1, perf.maxPixelRatio);
}

function applyResolution() {
  if (!renderer) return;
  const size = getViewportSize();
  renderer.setPixelRatio(getBasePixelRatio() * perf.resScale);
  renderer.setSize(size.w, size.h);
}

// 档位内分辨率微调：只重建 framebuffer，不触发材质重编译
function setResScale(value) {
  const next = Math.max(perf.resFloor, Math.min(perf.resCeil, value));
  if (Math.abs(next - perf.resScale) < 0.001) return false;
  perf.resScale = next;
  applyResolution();
  perf.forceRender = true;
  return true;
}

function refreshShadowMaterials() {
  if (!scene) return;
  scene.traverse(obj => {
    if (!obj.material) return;
    const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
    mats.forEach(m => { m.needsUpdate = true; });
  });
}

function applyTier(tier) {
  tier = Math.max(0, Math.min(QUALITY_TIERS.length - 1, tier));
  const t = QUALITY_TIERS[tier];
  perf.tier = tier;
  perf.resScale = t.resScale;
  perf.resFloor = t.resFloor;
  perf.resCeil = t.resCeil;
  perf.resAdjustUntil = 0;
  perf.maxPixelRatio = t.maxPixelRatio;
  perf.fpsCap = t.fpsCap;
  perf.shadowInterval = t.shadowInterval;
  perf.forceRender = true;

  let shaderChanged = false;
  applyResolution();

  if (renderer && mainSun) {
    if (mainSun.shadow.mapSize.width !== t.shadowSize) {
      if (mainSun.shadow.map) {
        mainSun.shadow.map.dispose();
        mainSun.shadow.map = null;
      }
      mainSun.shadow.mapSize.width = t.shadowSize;
      mainSun.shadow.mapSize.height = t.shadowSize;
    }
    const wantType = t.softShadow ? THREE.PCFSoftShadowMap : THREE.PCFShadowMap;
    if (renderer.shadowMap.type !== wantType) {
      renderer.shadowMap.type = wantType;
      shaderChanged = true;
    }
    if (renderer.shadowMap.enabled !== t.shadows) {
      renderer.shadowMap.enabled = t.shadows;
      shaderChanged = true;
    }
    renderer.shadowMap.needsUpdate = true;
  }

  // 每盏方向光都会进入 MeshStandardMaterial 的片元光照循环，低档位逐个关闭
  fillLights.forEach((light, i) => {
    const visible = i < t.fillLights;
    if (light.visible !== visible) {
      light.visible = visible;
      shaderChanged = true;
    }
  });

  // 轮胎凹凸贴图每像素额外做多次纹理采样；各向异性过滤同样按档位收敛
  if (materialLib && materialLib.rubber) {
    const rubber = materialLib.rubber;
    const bump = t.bumpMap ? rubber.map : null;
    if (rubber.bumpMap !== bump) {
      rubber.bumpMap = bump;
      shaderChanged = true;
    }
    if (rubber.map && rubber.map.anisotropy !== t.anisotropy) {
      rubber.map.anisotropy = t.anisotropy;
      rubber.map.needsUpdate = true;
    }
  }

  // 阴影类型/开关、方向光数量、凹凸贴图均参与 program 编译，跨档位时统一重编译一次
  if (shaderChanged) refreshShadowMaterials();

  // 低档位关闭毛玻璃背景模糊（叠在逐帧重绘的画布上，合成开销极高）
  if (document.body) {
    document.body.classList.toggle('perf-lite', tier >= 2);
  }
}

function detectGpuName() {
  try {
    const probe = document.createElement('canvas');
    const gl = probe.getContext('webgl') || probe.getContext('experimental-webgl');
    if (!gl) return '';
    const dbg = gl.getExtension('WEBGL_debug_renderer_info');
    const name = dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : '';
    const lose = gl.getExtension('WEBGL_lose_context');
    if (lose) lose.loseContext();
    return String(name || '');
  } catch (e) {
    return '';
  }
}

function detectInitialTier() {
  const gpu = detectGpuName();
  const cores = navigator.hardwareConcurrency || 4;
  const mobile = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
  const weakGpu = /UHD|HD Graphics|Mali|Adreno|PowerVR|SwiftShader|llvmpipe|Software|Basic Render/i.test(gpu);
  let score = 0;
  if (cores <= 4) score += 1;
  if (cores <= 2) score += 1;
  if (mobile) score += 1;
  // 集显 / 软件渲染是填充率瓶颈的主因，权重需高于"CPU 核数少"，
  // 否则 4 核 Intel UHD 只会落到档位 1（仍带 1024 软阴影 + 毛玻璃实时模糊）
  if (weakGpu) score += 2;
  else if (/Intel|Iris/i.test(gpu)) score += 1;
  if (navigator.deviceMemory && navigator.deviceMemory <= 4) score += 1;
  // 浏览器禁用 WEBGL_debug_renderer_info 时拿不到 GPU 名，低核数机器按保守策略处理
  if (!gpu && cores <= 4) score += 1;
  if (score >= 3) return 2;
  if (score >= 1) return 1;
  return 0;
}

// 初始档位需在创建 WebGLRenderer 之前确定（MSAA 不可运行时切换）
function resolveInitialTier() {
  const param = new URLSearchParams(window.location.search).get('q');
  let start = detectInitialTier();
  if (param !== null) {
    const idx = parseInt(param, 10);
    if (!isNaN(idx) && idx >= 0 && idx < QUALITY_TIERS.length) {
      start = idx;
      perf.locked = true;
    }
  }
  return start;
}

function initPerformanceGovernor() {
  const start = initialQualityTier !== null ? initialQualityTier : resolveInitialTier();
  applyTier(start);
  // 硬件探测判定的低配初始档位即自动升档下限：否则高刷屏上 fps≈70 (>58) 会被
  // 误判为"流畅"，一路升回档位 0，再掉帧降档并反复触发材质重编译
  if (!perf.locked) perf.autoMinTier = start;

  // 阴影改为按需更新：静止时彻底跳过 Shadow Pass，旋转时按档位隔帧刷新
  renderer.shadowMap.autoUpdate = false;
  renderer.shadowMap.needsUpdate = true;

  // 交互（拖拽/滚轮/视角动画）期间强制逐帧渲染，避免"静止判定"吃掉交互
  if (controls) {
    controls.addEventListener('change', () => {
      perf.controlsDirtyUntil = performance.now() + 400;
    });
  }

  const now = performance.now();
  perf.windowStart = now;
  perf.cooldownUntil = now + 1000; // 跳过首帧着色器编译/纹理上传造成的假性掉帧

  document.addEventListener('visibilitychange', () => {
    perf.paused = document.hidden;
    if (!perf.paused) {
      clock.getDelta(); // 丢弃暂停期间累积的时间，避免恢复瞬间跳帧
      perf.windowStart = performance.now();
      perf.framesInWindow = 0;
      perf.windowDirty = false;
      perf.badWindows = 0;
      perf.goodWindows = 0;
      perf.forceRender = true;
    }
  });

  // 调试/手动干预入口：控制台执行 MotoPerf.setTier(2) 可锁定指定档位，
  // 加 ?q=0|1|2|3 可在链接里直接锁定；不传参数则恢复自动调节。
  window.MotoPerf = {
    perf,
    tiers: QUALITY_TIERS,
    setTier(tier) {
      applyTier(tier);
      perf.locked = true;
      return QUALITY_TIERS[perf.tier];
    },
    auto() { perf.locked = false; },
    // 渲染统计快照（含阴影 Pass）：用于评估 draw call / 三角面 / 显存占用
    info() {
      if (!renderer) return null;
      return {
        calls: renderer.info.render.calls,
        triangles: renderer.info.render.triangles,
        programs: renderer.info.programs ? renderer.info.programs.length : 0,
        geometries: renderer.info.memory.geometries,
        textures: renderer.info.memory.textures,
        fps: Math.round(perf.fps),
        tier: perf.tier,
        pixelRatio: renderer.getPixelRatio(),
        resScale: perf.resScale,
        resFloor: perf.resFloor,
        resCeil: perf.resCeil,
        refreshRate: perf.refreshRate,
        fpsCap: perf.fpsCap
      };
    },
    // 静态几何合并收益评估：统计真实 mesh 数、投影体数、三角面数，
    // 以及按「父级刚性组 × 材质」归并后的理论 draw call 下限
    mergeStats() {
      if (!scene) return null;
      const buckets = new Set();
      let meshes = 0, casters = 0, triangles = 0;
      scene.traverse(o => {
        if (!o.isMesh && !o.isInstancedMesh) return;
        meshes++;
        if (o.castShadow) casters++;
        const g = o.geometry;
        if (g && g.attributes && g.attributes.position) {
          const verts = g.index ? g.index.count : g.attributes.position.count;
          triangles += (verts / 3) * (o.isInstancedMesh ? o.count : 1);
        }
        if (o.isInstancedMesh) return; // InstancedMesh 已是合批，计数但不参与归并
        buckets.add((o.parent ? o.parent.uuid : 'root') + '|' + (o.material ? o.material.uuid : 'none'));
      });
      return {
        meshes,
        shadowCasters: casters,
        triangles: Math.round(triangles),
        drawCallsAfterGroupMerge: buckets.size,
        currentDrawCalls: renderer ? renderer.info.render.calls : 0
      };
    }
  };
}

// 主动跳帧（后台暂停 / 画面静止）会让采样窗口的分母混入"本就不需要渲染"的时间，
// 直接算 fps 会得到接近 0 的假值并误触发降档，因此把整个窗口作废。
function markFrameSkipped() {
  perf.windowDirty = true;
}

// rAF 间隔在主动跳帧时仍按屏幕刷新率触发，故用其估计真实刷新率。
// 固定 55/58 阈值只适用于 60Hz 屏：144Hz 屏上跑 70fps 已明显卡顿却会被判为"好窗口"。
function sampleRefreshRate(now) {
  if (perf.rafLastTs > 0) {
    const gap = now - perf.rafLastTs;
    // 过滤掉卡顿造成的长间隔与后台节流，只保留可信的刷新节拍
    if (gap >= 5 && gap <= 40) {
      perf.rafGaps.push(gap);
      if (perf.rafGaps.length > 40) perf.rafGaps.shift();
      if (perf.rafGaps.length >= 12) {
        const sorted = perf.rafGaps.slice().sort((a, b) => a - b);
        const median = sorted[sorted.length >> 1];
        perf.refreshRate = Math.max(60, Math.round(1000 / median / 5) * 5);
      }
    }
  }
  perf.rafLastTs = now;
}

function perfSampleFrame(now) {
  perf.framesInWindow++;
  const elapsed = now - perf.windowStart;
  if (elapsed < 1000) return;

  const fps = (perf.framesInWindow * 1000) / elapsed;
  perf.framesInWindow = 0;
  perf.windowStart = now;

  // 窗口内出现过主动跳帧：fps 无统计意义，整窗丢弃，连击计数一并清零
  if (perf.windowDirty) {
    perf.windowDirty = false;
    perf.badWindows = 0;
    perf.goodWindows = 0;
    return;
  }
  perf.fps = fps;

  if (perf.locked) return;

  if (now < perf.cooldownUntil) {
    perf.badWindows = 0;
    perf.goodWindows = 0;
    return;
  }

  if (perf.verifyPending) {
    // 既然已降档，就不允许自动升回更高档位，避免升↔降抖动（每次还伴随材质重编译卡顿）
    perf.autoMinTier = Math.max(perf.autoMinTier, perf.tier);
    if (fps < perf.verifyBaseline + 2) {
      // 单档降幅很小(如 20→21fps) 时收益不足 2fps 是常态，只能限时冷却后再试下一档。
      // 旧逻辑在此永久锁死降档，导致低性能机器卡在中高档，永远到不了关闭毛玻璃/软阴影的低档位。
      perf.downgradeLockedUntil = now + 2000;
    }
    perf.verifyPending = false;
  }

  // 阈值按"实际目标帧率"归一：高刷屏上档位 2/3 有 60fps 上限，
  // 必须以 fpsCap 为目标，否则 fps 永远达不到 144*0.97，会被误判为持续掉帧且无法升分辨率
  const target = perf.fpsCap > 0 ? Math.min(perf.fpsCap, perf.refreshRate) : perf.refreshRate;
  const badBelow = target * 0.92;
  const goodAbove = target * 0.97;

  // 分辨率在档位内闭环微调：有余量优先换清晰度，掉帧则快速回落；
  // 每次调整后冷却，且本窗口不参与档位切换判定（避免重复触发材质重编译）
  if (now >= perf.resAdjustUntil) {
    if (fps > goodAbove && perf.resScale < perf.resCeil - 0.001) {
      if (setResScale(perf.resScale + 0.08)) {
        perf.resAdjustUntil = now + 1500;
        perf.badWindows = 0;
        perf.goodWindows = 0;
        return;
      }
    } else if (fps < badBelow && perf.resScale > perf.resFloor + 0.001) {
      if (setResScale(perf.resScale - 0.12)) {
        perf.resAdjustUntil = now + 800;
        perf.badWindows = 0;
        perf.goodWindows = 0;
        return;
      }
    }
  }

  if (fps < badBelow) { perf.badWindows++; perf.goodWindows = 0; }
  else if (fps > goodAbove) { perf.goodWindows++; perf.badWindows = 0; }
  else { perf.badWindows = 0; perf.goodWindows = 0; }

  // 初始冷却已过滤掉着色器编译造成的假性掉帧，一个坏窗口即可降档，缩短低端机满负载卡顿时间
  if (perf.badWindows >= 1 && perf.tier < QUALITY_TIERS.length - 1 && now >= perf.downgradeLockedUntil) {
    perf.verifyPending = true;
    perf.verifyBaseline = fps;
    applyTier(perf.tier + 1);
    perf.badWindows = 0;
    perf.cooldownUntil = now + 800;
  } else if (perf.goodWindows >= 6 && perf.tier > perf.autoMinTier) {
    applyTier(perf.tier - 1);
    perf.goodWindows = 0;
    perf.cooldownUntil = now + 2500;
  }
}

// 完全静止（无转动、无爆炸动画、无交互、相机未变化）时跳过渲染，CPU/GPU 归零
let _lastCamPos = new THREE.Vector3();
let _lastCamTarget = new THREE.Vector3();
let _lastCamZoom = -1;

function isSceneStatic(now) {
  if (perf.forceRender) { perf.forceRender = false; return false; }
  if (raycastPending) return false;
  if (now < perf.controlsDirtyUntil) return false;
  if (Math.abs((isExploded ? 1 : 0) - explodeFactor) > 1e-4) return false;

  const k = currentKine;
  if (k && (Math.abs(k.wheelRpm) > 0.01 || Math.abs(k.sumShaftRpm) > 0.01 ||
    Math.abs(k.mg2Rpm) > 0.01 || Math.abs(k.ringRpm) > 0.01 ||
    Math.abs(k.carrierRpm) > 0.01 || Math.abs(k.mg1Rpm) > 0.01)) return false;

  if (!camera || !controls) return false;
  if (camera.position.distanceToSquared(_lastCamPos) > 1e-8) return false;
  if (controls.target.distanceToSquared(_lastCamTarget) > 1e-8) return false;
  if (Math.abs(camera.zoom - _lastCamZoom) > 1e-6) return false;
  return true;
}

function markRenderedFrame() {
  if (!camera || !controls) return;
  _lastCamPos.copy(camera.position);
  _lastCamTarget.copy(controls.target);
  _lastCamZoom = camera.zoom;
}

let clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);

  const now = performance.now();
  sampleRefreshRate(now);

  // 页面切到后台：彻底停止渲染与物理步进
  if (perf.paused) { clock.getDelta(); markFrameSkipped(); return; }

  // 档位帧率上限（仅对 >60Hz 高刷屏生效，低刷屏不受影响）
  if (perf.fpsCap > 0 && now - perf.lastRenderTs < (1000 / perf.fpsCap) - 2) return;

  // 静止画面跳过整帧渲染
  if (isSceneStatic(now)) { clock.getDelta(); markFrameSkipped(); return; }

  perf.lastRenderTs = now;
  perf.frameId++;
  perfSampleFrame(now);

  const dt = Math.min(clock.getDelta(), 0.1);
  if (!currentKine) {
    currentKine = calculateKinematics(currentSpeed, currentIceRpm);
  }
  const kine = currentKine;

  // 帧级别节流射线检测
  if (raycastPending) {
    performRaycast();
    raycastPending = false;
  }

  const targetExplode = isExploded ? 1.0 : 0.0;
  // 按 dt 归一化的指数平滑：以 60fps 下 0.08/帧 为基准速率，
  // 高刷屏 (120/144Hz) 每帧步长自动减半，收敛耗时与 60Hz 一致
  const explodeLerpK = 1 - Math.pow(1 - 0.08, dt * 60);
  explodeFactor += (targetExplode - explodeFactor) * explodeLerpK;
  partsToExplode.forEach(item => {
    if (item.axis === 'z') {
      item.group.position.z = item.origPos.z + item.delta * explodeFactor;
    } else if (item.axis === 'y') {
      item.group.position.y = item.origPos.y + item.delta * explodeFactor;
    }
  });

  const RAD_PER_SEC = (Math.PI * 2) / 60;
  // 视觉转速缩放：0.028 ≈ 实际转速的 1/36，远慢于真车，便于肉眼观察转向与齿面啮合
  const speedScale = 0.028;

  // 1. 后轮 (逆时针正向旋转)
  const wheelDelta = kine.wheelRpm * RAD_PER_SEC * dt * speedScale;
  angles.wheel += wheelDelta;
  wheelGroup.rotation.z = angles.wheel;

  // 2. 副轴总成 (副轴大齿轮、实心轴、前小链轮完全刚性一体化逆时针旋转)
  const sumShaftDelta = kine.sumShaftRpm * RAD_PER_SEC * dt * speedScale;
  angles.sumShaft += sumShaftDelta;
  outShaftGroup.rotation.z = initialPhase.sumShaft + angles.sumShaft;

  // 链条线位移与小链轮分度圆转角严格绝对刚性绑定（无浮点累加漂移）
  updateChainLinks(angles.sumShaft * R_FRONT_SPROCKET);

  // 3. MG2 小齿轮 (顺时针外啮合)
  const mg2Delta = kine.mg2Rpm * RAD_PER_SEC * dt * speedScale;
  angles.mg2 -= mg2Delta;
  mg2Pinion.rotation.z = initialPhase.mg2 + angles.mg2;

  // 4. 齿圈 (顺时针外啮合)
  const ringDelta = kine.ringRpm * RAD_PER_SEC * dt * speedScale;
  angles.ring -= ringDelta;
  ringGearMesh.rotation.z = initialPhase.ring + angles.ring;

  // 5. 行星架与曲轴主齿轮
  const carrierDelta = kine.carrierRpm * RAD_PER_SEC * dt * speedScale;
  angles.carrier -= carrierDelta;
  carrierAssembly.rotation.z = initialPhase.carrier + angles.carrier;

  const iceDelta = (kine.carrierRpm * I_ICE_C) * RAD_PER_SEC * dt * speedScale;
  angles.ice += iceDelta;
  if (icePrimaryGear) {
    icePrimaryGear.rotation.z = initialPhase.ice + angles.ice;
  }

  // 6. 太阳轮与 MG1 电机转子 (机壳定子保持静止，转子与太阳轮同轴同步旋转)
  const sunDelta = kine.mg1Rpm * RAD_PER_SEC * dt * speedScale;
  angles.sun -= sunDelta;
  sunGear.rotation.z = initialPhase.sun + angles.sun;
  if (mg1RotorGroup) {
    mg1RotorGroup.rotation.z = initialPhase.sun + angles.sun;
  }

  // 行星轮在动参考系下的真实相对自转动力学：
  // 相对角速度增量 = - (ω_sun - ω_carrier) * (Z_sun / Z_planet)
  const planetRelDelta = - ((-sunDelta) - (-carrierDelta)) * (Z_SUN / Z_PLANET);
  angles.planetRel += planetRelDelta;

  planetMeshes.forEach(p => {
    // 行星架转角为 -angles.carrier，叠加自转增量
    p.mesh.rotation.z = initialPhase.planets[p.index] + angles.planetRel;
  });

  if (controls) controls.update();

  // 阴影按需刷新：档位越高刷新越稀疏（旋转件阴影变化缓慢，肉眼几乎无感）
  if (renderer && renderer.shadowMap.enabled) {
    if (perf.shadowInterval <= 1 || perf.frameId % perf.shadowInterval === 0) {
      renderer.shadowMap.needsUpdate = true;
    }
  }

  if (renderer && scene && camera) renderer.render(scene, camera);
  markRenderedFrame();
}

function ensureDependencies(callback) {
  if (window.THREE && THREE.OrbitControls) {
    callback();
    return;
  }

  // head 中已同步尝试过本地 lib/ 地址，且 window.onload 触发时其结果已确定：
  // 能走到这里说明本地至少有一个加载失败，重复请求同一本地地址毫无意义。
  // 因此此处只按需补齐：
  //   - THREE 缺失   → 依次从 CDN 加载 THREE，成功后按同序号 CDN 补加载 OrbitControls (版本匹配)；
  //   - THREE 已在位 → 只补加载 OrbitControls，绝不重复请求 THREE。
  const threeCdnList = [
    "https://cdn.jsdelivr.net/npm/three@0.128.0/build/three.min.js",
    "https://unpkg.com/three@0.128.0/build/three.min.js",
    "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"
  ];
  const ctrlCdnList = [
    "https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/controls/OrbitControls.js",
    "https://unpkg.com/three@0.128.0/examples/js/controls/OrbitControls.js",
    "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/examples/js/controls/OrbitControls.js"
  ];

  function showLoadError() {
    console.error("Three.js 资源加载失败，请检查网络连接");
    const alertBox = document.createElement('div');
    alertBox.className = "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 px-6 py-4 rounded-2xl glass-panel text-rose-400 z-50 text-center";
    alertBox.innerText = "Three.js 资源加载失败，请检查网络连接或刷新页面重试。";
    document.body.appendChild(alertBox);
  }

  // 补加载 OrbitControls (THREE 必须已就绪)；与 THREE 保持同序号 CDN，确保 r128 版本匹配
  function loadControls(idx) {
    if (idx >= ctrlCdnList.length) {
      showLoadError();
      return;
    }
    const s = document.createElement('script');
    s.src = ctrlCdnList[idx];
    s.onload = () => callback();
    s.onerror = () => loadControls(idx + 1);
    document.head.appendChild(s);
  }

  function loadThree(idx) {
    if (idx >= threeCdnList.length) {
      showLoadError();
      return;
    }
    const s = document.createElement('script');
    s.src = threeCdnList[idx];
    s.onload = () => loadControls(idx);
    s.onerror = () => loadThree(idx + 1);
    document.head.appendChild(s);
  }

  if (window.THREE) {
    loadControls(0);
  } else {
    loadThree(0);
  }
}

window.onload = function () {
  ensureDependencies(() => {
    initSceneAndModels();
  });
};
