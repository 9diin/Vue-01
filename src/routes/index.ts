import { createWebHistory, createRouter, type RouteRecordRaw } from "vue-router";

/** 페이지 컴포넌트 import */
import HomeView from "../views/Home.vue";

/** 라우트 설정 */
const routes: Array<RouteRecordRaw> = [{ path: "/", component: HomeView }];

/** 라우터 인스턴스 생성 */
const router = createRouter({
    history: createWebHistory(),
    routes: routes,
});

export default router;
