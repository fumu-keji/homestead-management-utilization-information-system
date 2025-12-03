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
        "外出务工",
        "搬迁安置",
        "一户多宅",
        "继承闲置",
        "长期空置",
        "其他原因",
      ],
    },
    yAxis: {
      type: "value",
      name: "数量",
    },
    series: [
      {
        name: "东城乡",
        type: "bar",
        stack: "total",
        data: [156, 98, 125, 86, 95, 42],
      },
      {
        name: "西城乡",
        type: "bar",
        stack: "total",
        data: [142, 85, 108, 75, 88, 38],
      },
      {
        name: "南城乡",
        type: "bar",
        stack: "total",
        data: [168, 105, 135, 92, 102, 48],
      },
      {
        name: "北城乡",
        type: "bar",
        stack: "total",
        data: [138, 88, 115, 78, 82, 35],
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
