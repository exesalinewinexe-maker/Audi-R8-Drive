// ========================================
// AUDI R8 DRIVE
// BeamNG-Inspired Vehicle Physics
// ========================================

class VehiclePhysics {
  constructor() {
    // Vehicle properties
    this.mass = 1650; // kg
    this.engineForce = 11000;
    this.brakeForce = 16000;
    this.dragCoefficient = 0.42;
    this.rollingResistance = 180;

    // Handling
    this.wheelbase = 2.65;
    this.maxSteeringAngle = 0.55;
    this.tireGrip = 1.15;
    this.driftGrip = 0.45;

    // Position and movement
    this.x = 0;
    this.y = 0;
    this.angle = 0;

    this.vx = 0;
    this.vy = 0;
    this.angularVelocity = 0;

    // Suspension
    this.suspensionHeight = 0;
    this.suspensionVelocity = 0;
    this.springStrength = 85;
    this.damping = 12;

    // Damage
    this.engineHealth = 100;
    this.steeringHealth = 100;
    this.bodyDamage = 0;

    // Nitro
    this.nitro = 100;
    this.nitroPower = 6000;

    // Controls
    this.throttle = 0;
    this.brake = 0;
    this.steering = 0;
    this.handbrake = false;
    this.boost = false;
  }

  // ========================================
  // INPUT
  // ========================================

  setControls({
    throttle = 0,
    brake = 0,
    steering = 0,
    handbrake = false,
    boost = false
  } = {}) {
    this.throttle = Math.max(0, Math.min(1, throttle));
    this.brake = Math.max(0, Math.min(1, brake));
    this.steering = Math.max(-1, Math.min(1, steering));
    this.handbrake = handbrake;
    this.boost = boost;
  }

  // ========================================
  // PHYSICS UPDATE
  // ========================================

  update(dt) {
    if (!Number.isFinite(dt) || dt <= 0) return;

    // Clamp time step for stability
    dt = Math.min(dt, 1 / 30);

    const forwardX = Math.cos(this.angle);
    const forwardY = Math.sin(this.angle);

    const rightX = -forwardY;
    const rightY = forwardX;

    // Velocity relative to vehicle
    let forwardSpeed =
      this.vx * forwardX +
      this.vy * forwardY;

    let lateralSpeed =
      this.vx * rightX +
      this.vy * rightY;

    // Engine damage reduces power
    const engineEfficiency =
      Math
