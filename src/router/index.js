import { createRouter, createWebHashHistory } from "vue-router";
// 引入模块路由

const routes = [
  {
    path: "/",
    component: () => import("@/components/singleComponent/AsideSkeleton.vue"),
    redirect: { name: "homesteadArchive" },
    children: [
      {
        path: "homesteadArchive",
        name: "homesteadArchive",
        meta: { activeMenuIndex: "homesteadArchive"},
        component: () => import("@/views/business/homesteadArchive/homesteadArchive.vue"),
      },
      {
        path: "qualificationReview",
        name: "qualificationReview",
        meta: { activeMenuIndex: "qualificationReview"},
        component: () => import("@/views/business/qualificationReview/qualificationReview.vue"),
      },
      {
        path: "approvalProcess",
        name: "approvalProcess",
        meta: { activeMenuIndex: "approvalProcess"},
        component: () => import("@/views/business/approvalProcess/approvalProcess.vue"),
      },
      {
        path: "violationMonitoring",
        name: "violationMonitoring",
        meta: { activeMenuIndex: "violationMonitoring"},
        component: () => import("@/views/business/violationMonitoring/violationMonitoring.vue"),
      },
      {
        path: "dataAnalysis",
        name: "dataAnalysis",
        meta: { activeMenuIndex: "dataAnalysis"},
        component: () => import("@/views/business/dataAnalysis/dataAnalysis.vue"),
      },

    ],
  },

];
export const router = createRouter({
    history: createWebHashHistory(),
    routes: routes
});
