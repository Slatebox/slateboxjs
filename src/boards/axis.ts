// slateboxjs/boards/axis: the axis boards' kit (a timeline, an estimate, a spectrum), its own chunk so a slate without
// one never downloads it. Load it after slateboxjs/boards, only for a slate that holds an axis board; loading it gives
// kitFor('axis') its kit and plugs the axis rules into the one gate.
//
//   const [{ kitFor }] = await Promise.all([import('slateboxjs/boards'), import('slateboxjs/boards/axis')])
import { registerBoardKit } from './index'
import { axisKit } from './axisKit'

export { axisInk, axisKit, axisLayout, axisDragBehavior, axisEditsBetween, axisMarker, markerPath, MARKER_HIT, paintAxis, type AxisGeometry, type AxisInk } from './axisKit'

registerBoardKit('axis', axisKit)
