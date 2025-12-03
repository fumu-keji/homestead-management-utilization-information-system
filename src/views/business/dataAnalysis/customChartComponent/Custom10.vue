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
      trigger: "item",
    },
    series: [
      {
        type: "pie",
        radius: ["40%", "70%"],
        data: [
          {
            value: 156,
            name: "超面积建设",
          },
          {
            value: 128,
            name: "未批先建",
          },
          {
            value: 95,
            name: "一户多宅",
          },
          {
            value: 68,
            name: "违规转让",
          },
          {
            value: 42,
            name: "其他违规",
          },
        ],
        itemStyle: {
          color: (params) => {
            const colors = [
              "#F56C6C",
              "#E6A23C",
              "#409EFF",
              "#67C23A",
              "#909399",
            ];
            return colors[params.dataIndex];
          },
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
