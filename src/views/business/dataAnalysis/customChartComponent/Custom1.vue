<template>
  <echart-render
    ref="renderRef"
    :options="renderOptions"
    :chartModel="renderModel"
  />
</template>
<script setup>
import { ref, useAttrs, onMounted } from "vue";
import * as echarts from "echarts/core";
const attrs = useAttrs();
let renderRef = ref(null);
let renderOptions = ref(null);
let renderModel = ref("");
onMounted(() => {
  initChart();
});
function initChart() {
  let optionRow = {
    tooltip: {
      trigger: "axis",
    },
    xAxis: {
      type: "category",
      data: [
        "东城乡",
        "西城乡",
        "南城乡",
        "北城乡",
        "中城乡",
        "东郊乡",
        "西郊乡",
        "南郊乡",
        "北郊乡",
        "中郊乡",
      ],
    },
    yAxis: {
      type: "value",
      name: "宗数",
    },
    series: [
      {
        type: "bar",
        data: [3256, 2890, 3568, 2866, 3125, 2756, 2980, 3342, 2698, 3010],
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            {
              offset: 0,
              color: "#83bff6",
            },
            {
              offset: 1,
              color: "#188df0",
            },
          ]),
        },
      },
    ],
  };
  if (optionRow) {
    renderOptions.value = optionRow;
    renderModel.value = attrs.darkModel ? "dark" : "light";
    renderRef.value.initRenderChart();
  }
}
defineExpose({
  initChart,
});
</script>
