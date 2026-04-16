type DotKey =
  | 'topLeft'
  | 'topCenter'
  | 'topRight'
  | 'middleLeft'
  | 'center'
  | 'middleRight'
  | 'bottomLeft'
  | 'bottomCenter'
  | 'bottomRight'

type DotState = Record<DotKey, boolean>

const defaultDotState: DotState = {
  topLeft: false,
  topCenter: false,
  topRight: false,
  middleLeft: false,
  center: false,
  middleRight: false,
  bottomLeft: false,
  bottomCenter: false,
  bottomRight: false,
}

const FACE_DOT_MAP: Record<number, DotKey[]> = {
  1: ['center'],
  2: ['topLeft', 'bottomRight'],
  3: ['topLeft', 'center', 'bottomRight'],
  4: ['topLeft', 'topRight', 'bottomLeft', 'bottomRight'],
  5: ['topLeft', 'topRight', 'center', 'bottomLeft', 'bottomRight'],
  6: ['topLeft', 'topRight', 'middleLeft', 'middleRight', 'bottomLeft', 'bottomRight'],
}

function buildDotState(value: number): DotState {
  const nextState: DotState = { ...defaultDotState }
  const activeDots = FACE_DOT_MAP[value] ?? FACE_DOT_MAP[1]

  activeDots.forEach((dotKey) => {
    nextState[dotKey] = true
  })

  return nextState
}

Component({
  properties: {
    value: {
      type: Number,
      value: 1,
      observer(nextValue: number) {
        this.setData({
          dots: buildDotState(nextValue),
        })
      },
    },
    size: {
      type: String,
      value: 'medium',
    },
  },
  data: {
    dots: buildDotState(1),
  },
})
