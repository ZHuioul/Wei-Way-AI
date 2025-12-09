<template>
    <view>
        <web-view :src="url"></web-view>
    </view>
</template>

<script>
    export default {
        data() {
            return {
                url: ''
            }
        },
        onLoad(options) {
            if (options.url) {
                // 处理相对路径，使其指向正确的服务器地址或本地路径
                // 注意：在真机或模拟器中，本地相对路径可能无法直接访问，通常需要部署到服务器
                // 这里假设资源已经部署或者在开发环境中可以通过相对路径访问（H5）
                // 如果是 App 端，本地 HTML 需要放在 static 目录下或者使用 hybrid 目录
                
                // 简单处理：如果是相对路径 ./assets/... 尝试修正
                let targetUrl = decodeURIComponent(options.url);
                if (targetUrl.startsWith('./')) {
                    // 在 H5 模式下，相对路径可能需要调整
                    // 在 App 模式下，通常需要将 HTML 放到 hybrid/html 目录下
                    // 这里为了演示，我们假设是在 H5 环境下运行，或者资源在服务器上
                     // 如果是本地调试，可能需要根据实际部署情况调整
                     // 暂时保持原样，或者替换为绝对路径
                }
                this.url = targetUrl;
            }
            if (options.title) {
                uni.setNavigationBarTitle({
                    title: options.title
                });
            }
        }
    }
</script>

<style>

</style>
