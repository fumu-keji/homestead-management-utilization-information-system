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
        "1月",
        "2月",
        "3月",
        "4月",
        "5月",
        "6月",
        "7月",
        "8月",
        "9月",
        "10月",
        "11月",
        "12月",
      ],
    },
    yAxis: {
      type: "value",
      name: "比例(%)",
    },
    series: [
      {
        name: "查处率",
        type: "line",
        data: [85, 88, 90, 87, 92, 89, 91, 93, 90, 94, 92, 95],
        smooth: true,
        lineStyle: {
          color: "#409EFF",
          width: 2,
        },
      },
      {
        name: "整改率",
        type: "line",
        data: [72, 75, 78, 76, 80, 77, 82, 85, 83, 86, 84, 88],
        smooth: true,
        lineStyle: {
          color: "#67C23A",
          width: 2,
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
