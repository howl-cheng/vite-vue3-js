<script setup>
import Header from '@/layout/header/index.vue'
import Menu from '@/layout/menu/index.vue'
import Appliaction from '@/layout/appliaction/index.vue'
</script>

<template>
  <div class="layout">
    <div class="header">
      <Header />
    </div>
    <div class="content">
      <div class="menu">
        <Menu />
      </div>
      <div class="application">
        <Appliaction />
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.layout {
  width: 100%;
  height: 100%;
  position: relative;
  .header {
    width: 100%;
    height: 0.6rem;
  }
  .content {
    width: 100%;
    height: calc(100% - 0.6rem);
    display: flex;
    .menu {
      height: 100%;
      background: #1f2033;
    }
    .application {
      width: 100%;
      height: 100%;
      background: #ccc;
      overflow: hidden;
    }
  }
}
</style>
