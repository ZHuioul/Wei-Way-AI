<template>
	<view class="content">
		<view class="page-list">
			<view class="page-item" v-for="(item, index) in pageList" :key="index" @click="navigateToPage(item)">
				<text>{{ item.pageName }}</text>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
                // 请将此处 IP 替换为您电脑的局域网 IP 地址，例如 http://192.168.1.5:3000
                // 如果是在电脑模拟器上运行，可以使用 http://localhost:3000
                baseUrl: 'http://localhost:3000', 
				pageList: [
                    {"appuuid":"1996865259960270848","buildType":1,"codeType":"html_module","configurationInformation":"{\"freelayoutType\":\"custom\",\"minWidth\":\"\",\"maxWidth\":\"\",\"customWidth\":\"adaptive\",\"customHeight\":\"adaptive\",\"minHeight\":\"\",\"maxHeight\":\"\",\"backgroundType\":\"color\",\"background\":\"#fff\",\"grid\":\"1\",\"height\":\"\",\"width\":\"\"}","createTime":"2025-12-05 16:52:32","createUser":"PH20251006YC0X9J","default":false,"folderFlag":false,"id":491736,"name":"APP启动页","pageName":"APP启动页","pageScene":"app","pageType":"0","pageUuid":"1989682095642902528","sort":3,"status":"0","updateTime":"2025-12-05 16:52:32","updateUser":"PH20251006YC0X9J","url":"./assets/page/1989682095642902528.html","uuid":"1989682095642902528"},
                    {"appuuid":"1996865259960270848","buildType":1,"codeType":"html_module","configurationInformation":"{\"freelayoutType\":\"custom\",\"minWidth\":\"\",\"maxWidth\":\"\",\"customWidth\":\"adaptive\",\"customHeight\":\"adaptive\",\"minHeight\":\"\",\"maxHeight\":\"\",\"backgroundType\":\"color\",\"background\":\"#fff\",\"grid\":\"1\",\"height\":\"\",\"width\":\"\"}","createTime":"2025-12-05 16:52:32","createUser":"PH20251006YC0X9J","default":false,"folderFlag":false,"id":491732,"name":"相机扫描界面","pageName":"相机扫描界面","pageScene":"app","pageType":"0","pageUuid":"1975899040990101504","sort":5,"status":"0","updateTime":"2025-12-05 16:52:32","updateUser":"PH20251006YC0X9J","url":"./assets/page/1975899040990101504.html","uuid":"1975899040990101504"},
                    {"appuuid":"1996865259960270848","buildType":1,"codeType":"html_module","configurationInformation":"{\"freelayoutType\":\"custom\",\"minWidth\":\"\",\"maxWidth\":\"\",\"customWidth\":\"adaptive\",\"customHeight\":\"adaptive\",\"minHeight\":\"\",\"maxHeight\":\"\",\"backgroundType\":\"color\",\"background\":\"#fff\",\"grid\":\"1\",\"height\":\"\",\"width\":\"\"}","createTime":"2025-12-05 16:52:32","createUser":"PH20251006YC0X9J","default":false,"folderFlag":false,"id":491733,"name":"AI分析加载界面","pageName":"AI分析加载界面","pageScene":"app","pageType":"0","pageUuid":"1975899462182109184","sort":7,"status":"0","updateTime":"2025-12-05 16:52:32","updateUser":"PH20251006YC0X9J","url":"./assets/page/1975899462182109184.html","uuid":"1975899462182109184"},
                    {"appuuid":"1996865259960270848","buildType":1,"codeType":"html_module","configurationInformation":"{\"freelayoutType\":\"custom\",\"minWidth\":\"\",\"maxWidth\":\"\",\"customWidth\":\"adaptive\",\"customHeight\":\"adaptive\",\"minHeight\":\"\",\"maxHeight\":\"\",\"backgroundType\":\"color\",\"background\":\"#fff\",\"grid\":\"1\",\"height\":\"\",\"width\":\"\"}","createTime":"2025-12-05 16:52:32","createUser":"PH20251006YC0X9J","default":false,"folderFlag":false,"id":491734,"name":"扫描结果界面","pageName":"扫描结果界面","pageScene":"app","pageType":"0","pageUuid":"1975900335952101376","sort":9,"status":"0","updateTime":"2025-12-05 16:52:32","updateUser":"PH20251006YC0X9J","url":"./assets/page/1975900335952101376.html","uuid":"1975900335952101376"},
                    {"appuuid":"1996865259960270848","buildType":1,"codeType":"html_module","configurationInformation":"{\"freelayoutType\":\"custom\",\"minWidth\":\"\",\"maxWidth\":\"\",\"customWidth\":\"adaptive\",\"customHeight\":\"adaptive\",\"minHeight\":\"\",\"maxHeight\":\"\",\"backgroundType\":\"color\",\"background\":\"#fff\",\"grid\":\"1\",\"height\":\"\",\"width\":\"\"}","createTime":"2025-12-05 16:52:32","createUser":"PH20251006YC0X9J","default":false,"folderFlag":false,"id":491746,"name":"登录页面","pageName":"登录页面","pageScene":"app","pageType":"0","pageUuid":"1991722128432431104","sort":11,"status":"0","updateTime":"2025-12-05 16:52:32","updateUser":"PH20251006YC0X9J","url":"./assets/page/1991722128432431104.html","uuid":"1991722128432431104"},
                    {"appuuid":"1996865259960270848","buildType":1,"codeType":"html_module","configurationInformation":"{\"freelayoutType\":\"custom\",\"minWidth\":\"\",\"maxWidth\":\"\",\"customWidth\":\"adaptive\",\"customHeight\":\"adaptive\",\"minHeight\":\"\",\"maxHeight\":\"\",\"backgroundType\":\"color\",\"background\":\"#fff\",\"grid\":\"1\",\"height\":\"\",\"width\":\"\"}","createTime":"2025-12-05 16:52:32","createUser":"PH20251006YC0X9J","default":false,"folderFlag":false,"id":491738,"name":"扫描首页","pageName":"扫描首页","pageScene":"app","pageType":"0","pageUuid":"1989691130186301440","sort":13,"status":"0","updateTime":"2025-12-05 16:52:32","updateUser":"PH20251006YC0X9J","url":"./assets/page/1989691130186301440.html","uuid":"1989691130186301440"},
                    {"appuuid":"1996865259960270848","buildType":1,"codeType":"html_module","configurationInformation":"{\"freelayoutType\":\"custom\",\"minWidth\":\"\",\"maxWidth\":\"\",\"customWidth\":\"adaptive\",\"customHeight\":\"adaptive\",\"minHeight\":\"\",\"maxHeight\":\"\",\"backgroundType\":\"color\",\"background\":\"#fff\",\"grid\":\"1\",\"height\":\"\",\"width\":\"\"}","createTime":"2025-12-05 16:52:32","createUser":"PH20251006YC0X9J","default":false,"folderFlag":false,"id":491713,"name":"健康日记","pageName":"健康日记","pageScene":"app","pageType":"0","pageUuid":"1975819050403495936","sort":15,"status":"0","updateTime":"2025-12-05 16:52:32","updateUser":"PH20251006YC0X9J","url":"./assets/page/1975819050403495936.html","uuid":"1975819050403495936"},
                    {"appuuid":"1996865259960270848","buildType":1,"codeType":"html_module","configurationInformation":"{\"freelayoutType\":\"custom\",\"minWidth\":\"\",\"maxWidth\":\"\",\"customWidth\":\"adaptive\",\"customHeight\":\"adaptive\",\"minHeight\":\"\",\"maxHeight\":\"\",\"backgroundType\":\"color\",\"background\":\"#fff\",\"grid\":\"1\",\"height\":\"\",\"width\":\"\"}","createTime":"2025-12-05 16:52:32","createUser":"PH20251006YC0X9J","default":false,"folderFlag":false,"id":491739,"name":"日记","pageName":"日记","pageScene":"app","pageType":"0","pageUuid":"1989950905406980096","sort":17,"status":"0","updateTime":"2025-12-05 16:52:32","updateUser":"PH20251006YC0X9J","url":"./assets/page/1989950905406980096.html","uuid":"1989950905406980096"},
                    {"appuuid":"1996865259960270848","buildType":1,"codeType":"html_module","configurationInformation":"{\"freelayoutType\":\"custom\",\"minWidth\":\"\",\"maxWidth\":\"\",\"customWidth\":\"adaptive\",\"customHeight\":\"adaptive\",\"minHeight\":\"\",\"maxHeight\":\"\",\"backgroundType\":\"color\",\"background\":\"#fff\",\"grid\":\"1\",\"height\":\"\",\"width\":\"\"}","createTime":"2025-12-05 16:52:32","createUser":"PH20251006YC0X9J","default":false,"folderFlag":false,"id":491742,"name":"我的","pageName":"我的","pageScene":"app","pageType":"0","pageUuid":"1991711314640109568","sort":21,"status":"0","updateTime":"2025-12-05 16:52:32","updateUser":"PH20251006YC0X9J","url":"./assets/page/1991711314640109568.html","uuid":"1991711314640109568"},
                    {"appuuid":"1996865259960270848","buildType":1,"codeType":"html_module","configurationInformation":"{\"freelayoutType\":\"custom\",\"minWidth\":\"\",\"maxWidth\":\"\",\"customWidth\":\"adaptive\",\"customHeight\":\"adaptive\",\"minHeight\":\"\",\"maxHeight\":\"\",\"backgroundType\":\"color\",\"background\":\"#fff\",\"grid\":\"1\",\"height\":\"\",\"width\":\"\"}","createTime":"2025-12-05 16:52:32","createUser":"PH20251006YC0X9J","default":false,"folderFlag":false,"id":491719,"name":"草本智慧子页面","pageName":"草本智慧子页面","pageScene":"app","pageType":"0","pageUuid":"1975843643671445504","sort":25,"status":"0","updateTime":"2025-12-05 16:52:32","updateUser":"PH20251006YC0X9J","url":"./assets/page/1975843643671445504.html","uuid":"1975843643671445504"},
                    {"appuuid":"1996865259960270848","buildType":1,"codeType":"html_module","configurationInformation":"{\"freelayoutType\":\"custom\",\"minWidth\":\"\",\"maxWidth\":\"\",\"customWidth\":\"adaptive\",\"customHeight\":\"adaptive\",\"minHeight\":\"\",\"maxHeight\":\"\",\"backgroundType\":\"color\",\"background\":\"#fff\",\"grid\":\"1\",\"height\":\"\",\"width\":\"\"}","createTime":"2025-12-05 16:52:32","createUser":"PH20251006YC0X9J","default":false,"folderFlag":false,"id":491720,"name":"正念运动子页面","pageName":"正念运动子页面","pageScene":"app","pageType":"0","pageUuid":"1975846917292163072","sort":27,"status":"0","updateTime":"2025-12-05 16:52:32","updateUser":"PH20251006YC0X9J","url":"./assets/page/1975846917292163072.html","uuid":"1975846917292163072"},
                    {"appuuid":"1996865259960270848","buildType":1,"codeType":"html_module","configurationInformation":"{\"freelayoutType\":\"custom\",\"minWidth\":\"\",\"maxWidth\":\"\",\"customWidth\":\"adaptive\",\"customHeight\":\"adaptive\",\"minHeight\":\"\",\"maxHeight\":\"\",\"backgroundType\":\"color\",\"background\":\"#fff\",\"grid\":\"1\",\"height\":\"\",\"width\":\"\"}","createTime":"2025-12-05 16:52:32","createUser":"PH20251006YC0X9J","default":false,"folderFlag":false,"id":491740,"name":"我的体质子页面副本","pageName":"我的体质子页面副本","pageScene":"app","pageType":"0","pageUuid":"1991698461891756032","sort":29,"status":"0","updateTime":"2025-12-05 16:52:32","updateUser":"PH20251006YC0X9J","url":"./assets/page/1991698461891756032.html","uuid":"1991698461891756032"},
                    {"appuuid":"1996865259960270848","buildType":1,"codeType":"html_module","configurationInformation":"{\"freelayoutType\":\"custom\",\"minWidth\":\"\",\"maxWidth\":\"\",\"customWidth\":\"adaptive\",\"customHeight\":\"adaptive\",\"minHeight\":\"\",\"maxHeight\":\"\",\"backgroundType\":\"color\",\"background\":\"#fff\",\"grid\":\"1\",\"height\":\"\",\"width\":\"\"}","createTime":"2025-12-05 16:52:32","createUser":"PH20251006YC0X9J","default":false,"folderFlag":false,"id":491718,"name":"我的饮食子页面","pageName":"我的饮食子页面","pageScene":"app","pageType":"0","pageUuid":"1975842388140097536","sort":31,"status":"0","updateTime":"2025-12-05 16:52:32","updateUser":"PH20251006YC0X9J","url":"./assets/page/1975842388140097536.html","uuid":"1975842388140097536"},
                    {"appuuid":"1996865259960270848","buildType":1,"codeType":"html_module","configurationInformation":"{\"freelayoutType\":\"custom\",\"minWidth\":\"\",\"maxWidth\":\"\",\"customWidth\":\"adaptive\",\"customHeight\":\"adaptive\",\"minHeight\":\"\",\"maxHeight\":\"\",\"backgroundType\":\"color\",\"background\":\"#fff\",\"grid\":\"1\",\"height\":\"\",\"width\":\"\"}","createTime":"2025-12-05 16:52:32","createUser":"PH20251006YC0X9J","default":false,"folderFlag":false,"id":491747,"name":"推荐食谱","pageName":"推荐食谱","pageScene":"app","pageType":"0","pageUuid":"1991725487914745856","sort":33,"status":"0","updateTime":"2025-12-05 16:52:32","updateUser":"PH20251006YC0X9J","url":"./assets/page/1991725487914745856.html","uuid":"1991725487914745856"},
                    {"appuuid":"1996865259960270848","buildType":1,"codeType":"html_module","configurationInformation":"{\"freelayoutType\":\"custom\",\"minWidth\":\"\",\"maxWidth\":\"\",\"customWidth\":\"adaptive\",\"customHeight\":\"adaptive\",\"minHeight\":\"\",\"maxHeight\":\"\",\"backgroundType\":\"color\",\"background\":\"#fff\",\"grid\":\"1\",\"height\":\"\",\"width\":\"\"}","createTime":"2025-12-05 16:52:32","createUser":"PH20251006YC0X9J","default":false,"folderFlag":false,"id":491748,"name":"查看食谱 ","pageName":"查看食谱 ","pageScene":"app","pageType":"0","pageUuid":"1991727238306856960","sort":35,"status":"0","updateTime":"2025-12-05 16:52:32","updateUser":"PH20251006YC0X9J","url":"./assets/page/1991727238306856960.html","uuid":"1991727238306856960"}
                ]
			}
		},
		onLoad() {

		},
		methods: {
			navigateToPage(item) {
				// 移除 ./ 前缀
                let relativePath = item.url.replace(/^\.\//, '');
                // 拼接完整 URL
                let fullUrl = `${this.baseUrl}/${relativePath}`;
                
				console.log('Navigate to:', item.pageName, fullUrl);
                uni.navigateTo({
                    url: `/pages/webview/webview?url=${encodeURIComponent(fullUrl)}&title=${item.pageName}`
                })
			}
		}
	}
</script>

<style>
	.content {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
	}

	.page-list {
		width: 100%;
		padding: 20rpx;
	}

	.page-item {
		padding: 20rpx;
		border-bottom: 1px solid #eee;
		background-color: #fff;
	}
</style>
