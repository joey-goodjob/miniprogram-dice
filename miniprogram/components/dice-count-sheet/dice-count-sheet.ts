import { MAX_DICE_COUNT, MIN_DICE_COUNT } from '../../utils/dice'

const countOptions = Array.from(
  { length: MAX_DICE_COUNT - MIN_DICE_COUNT + 1 },
  (_, index) => MIN_DICE_COUNT + index,
)

type SelectEvent = WechatMiniprogram.TouchEvent & {
  currentTarget: WechatMiniprogram.TouchEvent['currentTarget'] & {
    dataset: {
      count?: number | string
    }
  }
}

Component({
  properties: {
    visible: {
      type: Boolean,
      value: false,
    },
    currentCount: {
      type: Number,
      value: MIN_DICE_COUNT,
    },
  },
  data: {
    countOptions,
    titleText: '\u9009\u62e9\u9ab0\u5b50\u6570\u91cf',
    subtitleText: '\u672c\u6b21\u6447\u9ab0\u5b50\u7684\u9897\u6570\u4f1a\u5728\u4e0b\u6b21\u70b9\u51fb\u201c\u6447\u201d\u65f6\u751f\u6548',
    closeText: '\u5173\u95ed',
    itemSuffix: '\u9897',
  },
  methods: {
    handleMaskTap() {
      this.triggerEvent('close')
    },

    handleCloseTap() {
      this.triggerEvent('close')
    },

    handleSelect(event: SelectEvent) {
      const selectedCount = Number(event.currentTarget.dataset.count)

      if (Number.isNaN(selectedCount)) {
        return
      }

      this.triggerEvent('select', {
        count: selectedCount,
      })
    },
  },
})
