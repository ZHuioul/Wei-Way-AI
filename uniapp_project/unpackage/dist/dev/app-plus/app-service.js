if (typeof Promise !== "undefined" && !Promise.prototype.finally) {
  Promise.prototype.finally = function(callback) {
    const promise = this.constructor;
    return this.then(
      (value) => promise.resolve(callback()).then(() => value),
      (reason) => promise.resolve(callback()).then(() => {
        throw reason;
      })
    );
  };
}
;
if (typeof uni !== "undefined" && uni && uni.requireGlobal) {
  const global = uni.requireGlobal();
  ArrayBuffer = global.ArrayBuffer;
  Int8Array = global.Int8Array;
  Uint8Array = global.Uint8Array;
  Uint8ClampedArray = global.Uint8ClampedArray;
  Int16Array = global.Int16Array;
  Uint16Array = global.Uint16Array;
  Int32Array = global.Int32Array;
  Uint32Array = global.Uint32Array;
  Float32Array = global.Float32Array;
  Float64Array = global.Float64Array;
  BigInt64Array = global.BigInt64Array;
  BigUint64Array = global.BigUint64Array;
}
;
if (uni.restoreGlobal) {
  uni.restoreGlobal(Vue, weex, plus, setTimeout, clearTimeout, setInterval, clearInterval);
}
(function(vue) {
  "use strict";
  function formatAppLog(type, filename, ...args) {
    if (uni.__log__) {
      uni.__log__(type, filename, ...args);
    } else {
      console[type].apply(console, [...args, filename]);
    }
  }
  const _export_sfc = (sfc, props) => {
    const target = sfc.__vccOpts || sfc;
    for (const [key, val] of props) {
      target[key] = val;
    }
    return target;
  };
  const _sfc_main$2 = {
    data() {
      return {
        // 请将此处 IP 替换为您电脑的局域网 IP 地址，例如 http://192.168.1.5:3000
        // 如果是在电脑模拟器上运行，可以使用 http://localhost:3000
        baseUrl: "http://localhost:3000",
        pageList: [
          { "appuuid": "1996865259960270848", "buildType": 1, "codeType": "html_module", "configurationInformation": '{"freelayoutType":"custom","minWidth":"","maxWidth":"","customWidth":"adaptive","customHeight":"adaptive","minHeight":"","maxHeight":"","backgroundType":"color","background":"#fff","grid":"1","height":"","width":""}', "createTime": "2025-12-05 16:52:32", "createUser": "PH20251006YC0X9J", "default": false, "folderFlag": false, "id": 491736, "name": "APP启动页", "pageName": "APP启动页", "pageScene": "app", "pageType": "0", "pageUuid": "1989682095642902528", "sort": 3, "status": "0", "updateTime": "2025-12-05 16:52:32", "updateUser": "PH20251006YC0X9J", "url": "./assets/page/1989682095642902528.html", "uuid": "1989682095642902528" },
          { "appuuid": "1996865259960270848", "buildType": 1, "codeType": "html_module", "configurationInformation": '{"freelayoutType":"custom","minWidth":"","maxWidth":"","customWidth":"adaptive","customHeight":"adaptive","minHeight":"","maxHeight":"","backgroundType":"color","background":"#fff","grid":"1","height":"","width":""}', "createTime": "2025-12-05 16:52:32", "createUser": "PH20251006YC0X9J", "default": false, "folderFlag": false, "id": 491732, "name": "相机扫描界面", "pageName": "相机扫描界面", "pageScene": "app", "pageType": "0", "pageUuid": "1975899040990101504", "sort": 5, "status": "0", "updateTime": "2025-12-05 16:52:32", "updateUser": "PH20251006YC0X9J", "url": "./assets/page/1975899040990101504.html", "uuid": "1975899040990101504" },
          { "appuuid": "1996865259960270848", "buildType": 1, "codeType": "html_module", "configurationInformation": '{"freelayoutType":"custom","minWidth":"","maxWidth":"","customWidth":"adaptive","customHeight":"adaptive","minHeight":"","maxHeight":"","backgroundType":"color","background":"#fff","grid":"1","height":"","width":""}', "createTime": "2025-12-05 16:52:32", "createUser": "PH20251006YC0X9J", "default": false, "folderFlag": false, "id": 491733, "name": "AI分析加载界面", "pageName": "AI分析加载界面", "pageScene": "app", "pageType": "0", "pageUuid": "1975899462182109184", "sort": 7, "status": "0", "updateTime": "2025-12-05 16:52:32", "updateUser": "PH20251006YC0X9J", "url": "./assets/page/1975899462182109184.html", "uuid": "1975899462182109184" },
          { "appuuid": "1996865259960270848", "buildType": 1, "codeType": "html_module", "configurationInformation": '{"freelayoutType":"custom","minWidth":"","maxWidth":"","customWidth":"adaptive","customHeight":"adaptive","minHeight":"","maxHeight":"","backgroundType":"color","background":"#fff","grid":"1","height":"","width":""}', "createTime": "2025-12-05 16:52:32", "createUser": "PH20251006YC0X9J", "default": false, "folderFlag": false, "id": 491734, "name": "扫描结果界面", "pageName": "扫描结果界面", "pageScene": "app", "pageType": "0", "pageUuid": "1975900335952101376", "sort": 9, "status": "0", "updateTime": "2025-12-05 16:52:32", "updateUser": "PH20251006YC0X9J", "url": "./assets/page/1975900335952101376.html", "uuid": "1975900335952101376" },
          { "appuuid": "1996865259960270848", "buildType": 1, "codeType": "html_module", "configurationInformation": '{"freelayoutType":"custom","minWidth":"","maxWidth":"","customWidth":"adaptive","customHeight":"adaptive","minHeight":"","maxHeight":"","backgroundType":"color","background":"#fff","grid":"1","height":"","width":""}', "createTime": "2025-12-05 16:52:32", "createUser": "PH20251006YC0X9J", "default": false, "folderFlag": false, "id": 491746, "name": "登录页面", "pageName": "登录页面", "pageScene": "app", "pageType": "0", "pageUuid": "1991722128432431104", "sort": 11, "status": "0", "updateTime": "2025-12-05 16:52:32", "updateUser": "PH20251006YC0X9J", "url": "./assets/page/1991722128432431104.html", "uuid": "1991722128432431104" },
          { "appuuid": "1996865259960270848", "buildType": 1, "codeType": "html_module", "configurationInformation": '{"freelayoutType":"custom","minWidth":"","maxWidth":"","customWidth":"adaptive","customHeight":"adaptive","minHeight":"","maxHeight":"","backgroundType":"color","background":"#fff","grid":"1","height":"","width":""}', "createTime": "2025-12-05 16:52:32", "createUser": "PH20251006YC0X9J", "default": false, "folderFlag": false, "id": 491738, "name": "扫描首页", "pageName": "扫描首页", "pageScene": "app", "pageType": "0", "pageUuid": "1989691130186301440", "sort": 13, "status": "0", "updateTime": "2025-12-05 16:52:32", "updateUser": "PH20251006YC0X9J", "url": "./assets/page/1989691130186301440.html", "uuid": "1989691130186301440" },
          { "appuuid": "1996865259960270848", "buildType": 1, "codeType": "html_module", "configurationInformation": '{"freelayoutType":"custom","minWidth":"","maxWidth":"","customWidth":"adaptive","customHeight":"adaptive","minHeight":"","maxHeight":"","backgroundType":"color","background":"#fff","grid":"1","height":"","width":""}', "createTime": "2025-12-05 16:52:32", "createUser": "PH20251006YC0X9J", "default": false, "folderFlag": false, "id": 491713, "name": "健康日记", "pageName": "健康日记", "pageScene": "app", "pageType": "0", "pageUuid": "1975819050403495936", "sort": 15, "status": "0", "updateTime": "2025-12-05 16:52:32", "updateUser": "PH20251006YC0X9J", "url": "./assets/page/1975819050403495936.html", "uuid": "1975819050403495936" },
          { "appuuid": "1996865259960270848", "buildType": 1, "codeType": "html_module", "configurationInformation": '{"freelayoutType":"custom","minWidth":"","maxWidth":"","customWidth":"adaptive","customHeight":"adaptive","minHeight":"","maxHeight":"","backgroundType":"color","background":"#fff","grid":"1","height":"","width":""}', "createTime": "2025-12-05 16:52:32", "createUser": "PH20251006YC0X9J", "default": false, "folderFlag": false, "id": 491739, "name": "日记", "pageName": "日记", "pageScene": "app", "pageType": "0", "pageUuid": "1989950905406980096", "sort": 17, "status": "0", "updateTime": "2025-12-05 16:52:32", "updateUser": "PH20251006YC0X9J", "url": "./assets/page/1989950905406980096.html", "uuid": "1989950905406980096" },
          { "appuuid": "1996865259960270848", "buildType": 1, "codeType": "html_module", "configurationInformation": '{"freelayoutType":"custom","minWidth":"","maxWidth":"","customWidth":"adaptive","customHeight":"adaptive","minHeight":"","maxHeight":"","backgroundType":"color","background":"#fff","grid":"1","height":"","width":""}', "createTime": "2025-12-05 16:52:32", "createUser": "PH20251006YC0X9J", "default": false, "folderFlag": false, "id": 491742, "name": "我的", "pageName": "我的", "pageScene": "app", "pageType": "0", "pageUuid": "1991711314640109568", "sort": 21, "status": "0", "updateTime": "2025-12-05 16:52:32", "updateUser": "PH20251006YC0X9J", "url": "./assets/page/1991711314640109568.html", "uuid": "1991711314640109568" },
          { "appuuid": "1996865259960270848", "buildType": 1, "codeType": "html_module", "configurationInformation": '{"freelayoutType":"custom","minWidth":"","maxWidth":"","customWidth":"adaptive","customHeight":"adaptive","minHeight":"","maxHeight":"","backgroundType":"color","background":"#fff","grid":"1","height":"","width":""}', "createTime": "2025-12-05 16:52:32", "createUser": "PH20251006YC0X9J", "default": false, "folderFlag": false, "id": 491719, "name": "草本智慧子页面", "pageName": "草本智慧子页面", "pageScene": "app", "pageType": "0", "pageUuid": "1975843643671445504", "sort": 25, "status": "0", "updateTime": "2025-12-05 16:52:32", "updateUser": "PH20251006YC0X9J", "url": "./assets/page/1975843643671445504.html", "uuid": "1975843643671445504" },
          { "appuuid": "1996865259960270848", "buildType": 1, "codeType": "html_module", "configurationInformation": '{"freelayoutType":"custom","minWidth":"","maxWidth":"","customWidth":"adaptive","customHeight":"adaptive","minHeight":"","maxHeight":"","backgroundType":"color","background":"#fff","grid":"1","height":"","width":""}', "createTime": "2025-12-05 16:52:32", "createUser": "PH20251006YC0X9J", "default": false, "folderFlag": false, "id": 491720, "name": "正念运动子页面", "pageName": "正念运动子页面", "pageScene": "app", "pageType": "0", "pageUuid": "1975846917292163072", "sort": 27, "status": "0", "updateTime": "2025-12-05 16:52:32", "updateUser": "PH20251006YC0X9J", "url": "./assets/page/1975846917292163072.html", "uuid": "1975846917292163072" },
          { "appuuid": "1996865259960270848", "buildType": 1, "codeType": "html_module", "configurationInformation": '{"freelayoutType":"custom","minWidth":"","maxWidth":"","customWidth":"adaptive","customHeight":"adaptive","minHeight":"","maxHeight":"","backgroundType":"color","background":"#fff","grid":"1","height":"","width":""}', "createTime": "2025-12-05 16:52:32", "createUser": "PH20251006YC0X9J", "default": false, "folderFlag": false, "id": 491740, "name": "我的体质子页面副本", "pageName": "我的体质子页面副本", "pageScene": "app", "pageType": "0", "pageUuid": "1991698461891756032", "sort": 29, "status": "0", "updateTime": "2025-12-05 16:52:32", "updateUser": "PH20251006YC0X9J", "url": "./assets/page/1991698461891756032.html", "uuid": "1991698461891756032" },
          { "appuuid": "1996865259960270848", "buildType": 1, "codeType": "html_module", "configurationInformation": '{"freelayoutType":"custom","minWidth":"","maxWidth":"","customWidth":"adaptive","customHeight":"adaptive","minHeight":"","maxHeight":"","backgroundType":"color","background":"#fff","grid":"1","height":"","width":""}', "createTime": "2025-12-05 16:52:32", "createUser": "PH20251006YC0X9J", "default": false, "folderFlag": false, "id": 491718, "name": "我的饮食子页面", "pageName": "我的饮食子页面", "pageScene": "app", "pageType": "0", "pageUuid": "1975842388140097536", "sort": 31, "status": "0", "updateTime": "2025-12-05 16:52:32", "updateUser": "PH20251006YC0X9J", "url": "./assets/page/1975842388140097536.html", "uuid": "1975842388140097536" },
          { "appuuid": "1996865259960270848", "buildType": 1, "codeType": "html_module", "configurationInformation": '{"freelayoutType":"custom","minWidth":"","maxWidth":"","customWidth":"adaptive","customHeight":"adaptive","minHeight":"","maxHeight":"","backgroundType":"color","background":"#fff","grid":"1","height":"","width":""}', "createTime": "2025-12-05 16:52:32", "createUser": "PH20251006YC0X9J", "default": false, "folderFlag": false, "id": 491747, "name": "推荐食谱", "pageName": "推荐食谱", "pageScene": "app", "pageType": "0", "pageUuid": "1991725487914745856", "sort": 33, "status": "0", "updateTime": "2025-12-05 16:52:32", "updateUser": "PH20251006YC0X9J", "url": "./assets/page/1991725487914745856.html", "uuid": "1991725487914745856" },
          { "appuuid": "1996865259960270848", "buildType": 1, "codeType": "html_module", "configurationInformation": '{"freelayoutType":"custom","minWidth":"","maxWidth":"","customWidth":"adaptive","customHeight":"adaptive","minHeight":"","maxHeight":"","backgroundType":"color","background":"#fff","grid":"1","height":"","width":""}', "createTime": "2025-12-05 16:52:32", "createUser": "PH20251006YC0X9J", "default": false, "folderFlag": false, "id": 491748, "name": "查看食谱 ", "pageName": "查看食谱 ", "pageScene": "app", "pageType": "0", "pageUuid": "1991727238306856960", "sort": 35, "status": "0", "updateTime": "2025-12-05 16:52:32", "updateUser": "PH20251006YC0X9J", "url": "./assets/page/1991727238306856960.html", "uuid": "1991727238306856960" }
        ]
      };
    },
    onLoad() {
    },
    methods: {
      navigateToPage(item) {
        let relativePath = item.url.replace(/^\.\//, "");
        let fullUrl = `${this.baseUrl}/${relativePath}`;
        formatAppLog("log", "at pages/index/index.vue:47", "Navigate to:", item.pageName, fullUrl);
        uni.navigateTo({
          url: `/pages/webview/webview?url=${encodeURIComponent(fullUrl)}&title=${item.pageName}`
        });
      }
    }
  };
  function _sfc_render$1(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "content" }, [
      vue.createElementVNode("view", { class: "page-list" }, [
        (vue.openBlock(true), vue.createElementBlock(
          vue.Fragment,
          null,
          vue.renderList($data.pageList, (item, index) => {
            return vue.openBlock(), vue.createElementBlock("view", {
              class: "page-item",
              key: index,
              onClick: ($event) => $options.navigateToPage(item)
            }, [
              vue.createElementVNode(
                "text",
                null,
                vue.toDisplayString(item.pageName),
                1
                /* TEXT */
              )
            ], 8, ["onClick"]);
          }),
          128
          /* KEYED_FRAGMENT */
        ))
      ])
    ]);
  }
  const PagesIndexIndex = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["render", _sfc_render$1], ["__file", "/Users/mac/Documents/Wei Way AI/uniapp_project/pages/index/index.vue"]]);
  const _sfc_main$1 = {
    data() {
      return {
        url: ""
      };
    },
    onLoad(options) {
      if (options.url) {
        let targetUrl = decodeURIComponent(options.url);
        if (targetUrl.startsWith("./"))
          ;
        this.url = targetUrl;
      }
      if (options.title) {
        uni.setNavigationBarTitle({
          title: options.title
        });
      }
    }
  };
  function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", null, [
      vue.createElementVNode("web-view", { src: $data.url }, null, 8, ["src"])
    ]);
  }
  const PagesWebviewWebview = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["render", _sfc_render], ["__file", "/Users/mac/Documents/Wei Way AI/uniapp_project/pages/webview/webview.vue"]]);
  __definePage("pages/index/index", PagesIndexIndex);
  __definePage("pages/webview/webview", PagesWebviewWebview);
  const _sfc_main = {
    onLaunch: function() {
      formatAppLog("log", "at App.vue:4", "App Launch");
    },
    onShow: function() {
      formatAppLog("log", "at App.vue:7", "App Show");
    },
    onHide: function() {
      formatAppLog("log", "at App.vue:10", "App Hide");
    }
  };
  const App = /* @__PURE__ */ _export_sfc(_sfc_main, [["__file", "/Users/mac/Documents/Wei Way AI/uniapp_project/App.vue"]]);
  function createApp() {
    const app = vue.createVueApp(App);
    return {
      app
    };
  }
  const { app: __app__, Vuex: __Vuex__, Pinia: __Pinia__ } = createApp();
  uni.Vuex = __Vuex__;
  uni.Pinia = __Pinia__;
  __app__.provide("__globalStyles", __uniConfig.styles);
  __app__._component.mpType = "app";
  __app__._component.render = () => {
  };
  __app__.mount("#app");
})(Vue);
