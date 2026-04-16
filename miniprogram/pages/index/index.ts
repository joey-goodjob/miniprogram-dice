import {
  DEFAULT_DICE_COUNT,
  clampDiceCount,
  rollDice,
  sumDice,
  type DiceValue,
} from '../../utils/dice'

type DiceCard = {
  key: string
  value: DiceValue
}

type DiceRollState = {
  pageTitle: string
  diceCount: number
  diceValues: DiceValue[]
  diceCards: DiceCard[]
  totalPoints: number
  isRolling: boolean
  isCountPickerVisible: boolean
  statusText: string
  scoreUnit: string
  resultPrefix: string
  resultSuffix: string
  rollIdleLabel: string
  rollLoadingLabel: string
}

type CountSelectEvent = WechatMiniprogram.CustomEvent<{ count: number }>

const ROLL_ANIMATION_DURATION = 960
const initialDiceValues = rollDice(DEFAULT_DICE_COUNT)

let rollTimer: ReturnType<typeof setTimeout> | null = null

function buildDiceCards(values: DiceValue[]): DiceCard[] {
  return values.map((value, index) => ({
    key: `${index}-${value}`,
    value,
  }))
}

Component({
  data: {
    pageTitle: '\u6447\u9ab0\u5b50',
    diceCount: DEFAULT_DICE_COUNT,
    diceValues: initialDiceValues,
    diceCards: buildDiceCards(initialDiceValues),
    totalPoints: sumDice(initialDiceValues),
    isRolling: false,
    isCountPickerVisible: false,
    statusText: '\u8f7b\u89e6\u4e0b\u65b9\u91d1\u8272\u6309\u94ae\uff0c\u6447\u51fa\u65b0\u7684\u9ab0\u5b50\u7ed3\u679c',
    scoreUnit: '\u70b9',
    resultPrefix: '\u7b2c',
    resultSuffix: '\u9897',
    rollIdleLabel: '\u6447',
    rollLoadingLabel: '\u6447\u52a8\u4e2d...',
  } as DiceRollState,
  lifetimes: {
    detached() {
      if (rollTimer !== null) {
        clearTimeout(rollTimer)
        rollTimer = null
      }
    },
  },
  methods: {
    openCountPicker() {
      if (this.data.isRolling) {
        return
      }

      this.setData({
        isCountPickerVisible: true,
      })
    },

    closeCountPicker() {
      this.setData({
        isCountPickerVisible: false,
      })
    },

    handleCountSelect(event: CountSelectEvent) {
      const nextCount = clampDiceCount(Number(event.detail.count))

      this.setData({
        diceCount: nextCount,
        isCountPickerVisible: false,
        statusText: `\u5df2\u9009\u62e9 ${nextCount} \u9897\u9ab0\u5b50\uff0c\u70b9\u6309\u201c\u6447\u201d\u5f00\u59cb`,
      })
    },

    handleRoll() {
      if (this.data.isRolling) {
        return
      }

      if (rollTimer !== null) {
        clearTimeout(rollTimer)
      }

      const diceCount = this.data.diceCount
      const diceValues = rollDice(diceCount)
      const totalPoints = sumDice(diceValues)

      this.setData({
        isRolling: true,
        isCountPickerVisible: false,
        statusText: '\u9ab0\u76c5\u6447\u52a8\u4e2d\uff0c\u8bf7\u7a0d\u5019\u5f00\u76c5...',
      })

      rollTimer = setTimeout(() => {
        this.setData({
          diceValues,
          diceCards: buildDiceCards(diceValues),
          totalPoints,
          isRolling: false,
          statusText: `\u672c\u6b21\u5171 ${diceCount} \u9897\u9ab0\u5b50\uff0c\u518d\u6447\u4e00\u6b21\u8bd5\u8bd5\u624b\u6c14`,
        })
        rollTimer = null
      }, ROLL_ANIMATION_DURATION)
    },
  },
})
