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
      name: "天数",
    },
    series: [
      {
        type: "bar",
        data: [15, 18, 12, 16, 14, 19, 13, 20, 15, 17],
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            {
              offset: 0,
              color: "#f6ad55",
            },
            {
              offset: 1,
              color: "#e6a23c",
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
