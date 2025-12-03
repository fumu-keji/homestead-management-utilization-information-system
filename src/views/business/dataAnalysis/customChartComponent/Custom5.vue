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
      name: "闲置率(%)",
    },
    series: [
      {
        type: "bar",
        data: [18.5, 15.8, 20.2, 16.9, 17.5, 19.8, 14.5, 21.6, 15.2, 18.9],
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            {
              offset: 0,
              color: "#f78989",
            },
            {
              offset: 1,
              color: "#f56c6c",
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
