import router from './index'

/*
 * 路由守卫
 */
router.beforeEach((to, from) => {
  // 设置页面标题
  if (to.meta?.title) {
    document.title = `${to.meta.title} - 讯飞数字人`
  }
})

router.afterEach(() => {
  // 页面切换后滚动到顶部
  window.scrollTo(0, 0)
})
