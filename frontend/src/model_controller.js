import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160/build/three.module.js';

// Maps API joint names to GLB bone names in your model.
// Update these to match the actual bone names in your .glb file.
const BONE_MAP = {
  hand:   'mixamorigRightHand',
  wrist:  'mixamorigRightForeArm',
  elbow:  'mixamorigRightArm',
  arm:    'mixamorigRightShoulder',
  torso:  'mixamorigSpine',
  spine:  'mixamorigSpine1',
};

/**
 * Applies a rotation to the correct bone based on the API response.
 * @param {Object} response - { joint, action, degrees }
 * @param {THREE.Group|null} model - the loaded GLB scene
 */
export function applyBoneRotation(response, model) {
  if (!model) {
    console.warn('[model_controller] No model loaded yet.');
    return;
  }

  const boneName = BONE_MAP[response.joint];
  if (!boneName) {
    console.warn('[model_controller] Unknown joint:', response.joint);
    return;
  }

  const bone = model.getObjectByName(boneName);
  if (!bone) {
    console.warn('[model_controller] Bone not found in model:', boneName);
    return;
  }

  const radians = THREE.MathUtils.degToRad(response.degrees);

  // Adjust axis per joint action — customise as needed
  switch (response.action) {
    case 'turn_up':
    case 'turn_down':
      bone.rotation.x += (response.action === 'turn_up' ? -1 : 1) * radians;
      break;
    case 'raise':
      bone.rotation.z -= radians;
      break;
    case 'lower':
      bone.rotation.z += radians;
      break;
    case 'turn':
    case 'rotate':
      bone.rotation.y += radians;
      break;
    case 'tilt':
      bone.rotation.x += radians;
      break;
    default:
      bone.rotation.y += radians;
  }

  console.log(`[model_controller] ${boneName} rotated ${response.degrees}° (${response.action})`);
}
