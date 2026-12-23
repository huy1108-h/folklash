// Nạp hiệu ứng pixel của pixelfx (https://github.com/patch-gg/pixelfx, giấy phép MIT, xem pixelfx/LICENSE.txt).
// Nếu không nạp được thì menu vẫn chạy, chỉ thiếu lửa, hoa rơi, tuyết...
import { createFrame, clearFrame, createFx, composite } from '../../pixelfx/src/core/index.js';
import * as campfire from '../../pixelfx/src/fx/fire/campfire.js';
import * as poof from '../../pixelfx/src/fx/spawn/poof.js';
import * as cherry from '../../pixelfx/src/fx/weather/cherry-blossoms.js';
import * as snow from '../../pixelfx/src/fx/weather/snow.js';
import * as aurora from '../../pixelfx/src/fx/weather/aurora.js';
import * as rays from '../../pixelfx/src/fx/weather/god-rays.js';
import * as leaves from '../../pixelfx/src/fx/weather/falling-leaves.js';
import * as fireflies from '../../pixelfx/src/fx/weather/fireflies.js';
import * as stars from '../../pixelfx/src/fx/weather/shooting-stars.js';
window.PFX = { createFrame, clearFrame, createFx, composite, campfire, poof, cherry, snow, aurora, rays, leaves, fireflies, stars };
