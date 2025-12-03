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
        "2015年",
        "2016年",
        "2017年",
        "2018年",
        "2019年",
        "2020年",
        "2021年",
        "2022年",
        "2023年",
        "2024年",
      ],
    },
    yAxis: {
      type: "value",
      name: "宗数",
    },
    series: [
      {
        type: "line",
        data: [
          9500, 9850, 10200, 10650, 11100, 11520, 11890, 12180, 12420, 12580,
        ],
        smooth: true,
        lineStyle: {
          color: "#67C23A",
          width: 2,
        },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            {
              offset: 0,
              color: "rgba(103, 194, 58, 0.3)",
            },
            {
              offset: 1,
              color: "rgba(103, 194, 58, 0.1)",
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
