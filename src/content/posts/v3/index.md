---
title: 技术升级？针对uBlock？换掉Manifest V2的Google，骂挨的冤不冤？
published: 2026-07-11
description: Google将彻底停止支持Manifest V2，也就是说依赖V2的插件即将永远不可用。包括著名的广告拦截器uBlock Origin。有人说是为了技术升级大势所趋，有人说作为替代品的V3就是针对uBlock Origin。所有为什么会影响到广告拦截器？如何继续优雅的拦截广告？Google骂挨的冤不冤？
category: 技术
tags:
  - 长篇
  - 开源替代
  - 教程向
  - firefox
  - Google
image: https://box.pgntgz.org/posts/v3/%E5%B0%81%E9%9D%A2.avif
---
### uBlock Origin 之死
[^1]Google将在8 月 31 日起从 Chrome 商店中移除所有 Manifest V2 （MV2）扩展程序,其中包括大名鼎鼎的广告拦截插件——**uBlock Origin。**
![Pasted image 20260711015900.png](https://box.pgntgz.org/posts/v3/Pasted%20image%2020260711015900.webp)
事实上在去年Google在chrome就已经默认禁用了MV2,你需要开启开发者模式才可以使用uBlock Origin，在当时我就嫌弃chrome死活配置不好Fcitx5加上我不想装改uBlock Origin像西天取经就跳槽到了Firefox。

这次Google又显然的挨大骂，当然也有人为Google喊冤——MV3取代MV2是先进取代落后，是uBlock Origin自己不与时俱进。所以**换掉Manifest V2的Google，骂挨的冤不冤？**

### 为啥非uBlock Origin不可？
任何市场都有替代品，在广告拦截上一样，uBlock Origin有一堆替代品，但在这一领域的替代品为何都无法撼动uBlock Origin？
![这个要缩放80.png|316](https://box.pgntgz.org/posts/v3/%E8%BF%99%E4%B8%AA%E8%A6%81%E7%BC%A9%E6%94%BE80.webp)<center>*图 ：正在运行的UBO*</center>
#### 开动脑筋
其实答案很简单——大伙都开动脑筋**搞商业化了**。死掉的家伙满坑满谷，包括但不限于：

1. Adblock Plus——搞“可接受广告”（Acceptable Ads）计划。表面上地宣称“这为了帮助小网站生存，我们放行不打扰用户的良心广告”。实际上是要付钱给Eyeo GmbH作为白名单费用，[^2]支付者包括Google，微软，AWS等等
2. AdBlock——靠名字好自带自然流量，不过2015 年 10 月原作者宣布将 AdBlock 出售给了一位拒绝透露姓名的匿名买家，[^4]然后就是宣布 AdBlock 将全面参与前面说的Adblock Plus的Acceptable Ads计划，直到2021 年 4 月，Adblock Plus 的母公司 **Eyeo GmbH 正式对外宣布全面收购 AdBlock** 及其背后的公司。
3.  Ghostery——他的母公司 Evidon 本身就是数字营销行业的成员，Ghostery和很多开源应用一样会鼓励用户开启一个数据分享计划“帮我们收集追踪器数据以优化拦截”，可[^3]实际上如果你看了天书一样的条例会发现**这些数据被卖给广告商**。
4. uBlock——uBlock Origin曾经不叫uBlock Origin就叫uBlock，维护者gorhill图方便在 2015 年把 `uBlock` 这个项目名和所有权转让给了一个叫 Chris Aljoudi 的开发者。结果这货立马开始搞修正先是开了捐款，还试图加入Acceptable Ads计划。
![Adblock Plus的可接受广告示意图.png](https://box.pgntgz.org/posts/v3/Adblock%20Plus%E7%9A%84%E5%8F%AF%E6%8E%A5%E5%8F%97%E5%B9%BF%E5%91%8A%E7%A4%BA%E6%84%8F%E5%9B%BE.webp)<center>*图 ：Adblock Plus对可接受广告的示意图*</center>
#### UBO为何独善其身？
gorhill在上面的uBlock这件事情后立马重上井冈山，并把新项目命名为uBlock **Origin** Origin在英文中意为起源和血统。至于分裂后的uBlock遭[AdBlock](https://zh.wikipedia.org/wiki/AdBlock "AdBlock")开发商收购。

至于为啥非uBlock Origin不可？uBlock Origin的开发者gorhill并不缺钱。uBlock Origin按照GPLv3开放源代码，uBlock Origin的隐私条款十分简单，主要就是：

[^5]
> - uBO has no home server.  
>     uBO没有主服务器。
> - uBO doesn't embed any analytic or telemetry hooks in its code.  
>     uBO的代码中没有嵌入任何分析或遥测钩子。
> - uBO doesn't accept donations or any other form of financing.  
>     uBO不接受捐款或其他任何形式的融资。

除了不接受任何捐款（他们更希望把钱捐给屏蔽规则的维护者），UBO甚至没有中心服务器，它连CDN都是去中心化的——UBO选择了四个免费提供商（cloudflare，Github，jsdelivr，statically）每次更新规则会随机抽一个CDN拉取。

现在还在的竞争者就是AdGuard和Brave。AdGuard是一家专门经营此类服务的公司，类似proton的感觉，AdGuard是引流产品你会频繁看到他们的广告，推销他们更高级的 AdGuard Premium 独立客户端，不过好歹是良心钱。

[^6]Brave的黑历史就是比如企图把拦截掉的广告换成自己的，并且在注册交易所时自动填充他们的收款码。不过貌似改了？不知道。还有就是Brave不是一个简单的插件是整个的浏览器，和UBO很难直接对比。**并且作为同性恋者我主观上会讨厌Brave**，因为Brave的CEO  Brendan Eich曾是mozilla的CEO，但其被爆出向加州第8号提案的政治捐款1000$，这项法案旨在将加利福尼亚州内婚姻关系的定义仅限定于异性之间，从而否定同性婚姻的正当性。哪怕Firefox&mozilla选择让其滚蛋，Brendan Eich至今仍然拒绝为可能因为他而分离的同姓伴侣道歉————**当然我认同这是他的政治表达自由**，当然在这里用更长的篇幅介绍Brave的商业道德的瑕疵是我的表达自由

所有，总结来说：
如果你希望用极低的内存消耗屏蔽所有广告和追踪器，而且你不希望卖掉你的隐私给商业公司，**就是非uBlock Origin不可**

### Google挨骂冤枉吗？
Google挨骂的主要原因是换掉Manifest V2 。善意解读下最好的辩护理由就是Google在做技术升级，这就牵扯到了第一个问题

#### MV3都改了啥？
抛开UBO不谈，MV3的确是有技术升级，最重要的就是安全性的改进：
![Pasted image 20260711013805.png](https://box.pgntgz.org/posts/v3/Pasted%20image%2020260711013805.webp)<center>*图 ：GNU LibreJS项目*</center>
大家都知道不明来源JS是个严重的安全问题，RMS本人极其讨厌JS的特性，他称JS是“非自由软件陷阱”（The JavaScript Trap），因为相比明文的HTML，JS的恶意程序可以编译为二进制（BTW，前文的Brendan Eich正是JS之父）。RMS还为此发动了LibreJS（不过和GNU大多数怀着美好愿望的项目一样烂尾了）。Tor的增强模式会直接屏蔽所有JS，而MV2允许扩展从远程服务器动态下载并运行 JavaScript扩展里要运行的每一行 JavaScript 代码，而在MV3，JS都必须死死地打包在下载的 `.zip` 插件包里，必须通过 Chrome Web Store 的静态和动态上架审核。极大改善了安全性。

此外还有：Service Workers 替代 Background Pages，改为事件驱动可以缓解插件内存占用问题，插件闲置会休眠；MV2 充斥着极其恶心的**回调地狱（Callback Hell）** MV3推动**Promise** 架构方便开发者；引入了更强大的运行时可选权限改善了权限控制.........


BUT，**这不是Google可以被善意解读的理由**，**抛开UBO不谈？根本抛不开！**
#### 为啥“抛不开”？
UBO的运作流程：是是浏览器收到网络请求 $\rightarrow$ 拦截并丢给 uBO $\rightarrow$ uBO 用自己的规则库匹配$\rightarrow$ 告诉浏览器“放行”或“拦截”。这个过程严重依赖`webRequest` API。

**而Google十分鸡贼的在技术进步中夹带私活的砍掉了`webRequest` API**

Google在更新中直接砍掉了 `webRequest` 的修改功能，换成了 **`declarativeNetRequest` (DNR) API**。现在扩展不能直接拦截请求了，必须提前把过滤规则打包成一个死板的列表交给浏览器，**匹配动作只能由浏览器完成**。

这就完了？Google 在 MV3 中对规则数量设置了严格的上限（最初只有 3 万条，后来放宽但依然远不够用）。对于动辄加载几十万条规则的 uBO 来说，根本是地狱。uBlock Origin针对MV3推出了uBlock Origin Lite，但是在性能和成效上显著落后完整的UBO。

#### FIrefox呢？
首先mozilla就宣布Firefox对MV2的支持将是不限期的。
![Pasted image 20260711013342.png](https://box.pgntgz.org/posts/v3/Pasted%20image%2020260711013342.webp)
<center><em>图：firefox不会放弃MV2</em></center>

当然mozilla从网景的打不过我开源重组为mozilla，到也是今天身经百战了，网景发布时Google都没成立，在做浏览器你Google才是too young,too simple的。mozilla怎么会不知道MV2不如MV3？mozilla2022年就支持了MV3。**而mozilla版本的MV3不会干掉UBO**

mozilla做的极其简单，把`webRequest` API加回来不就行了。于是UBO就又活了，就这么简单。Firefox和所有以Gecko为上游的浏览器都会支持MV2且哪怕MV2真的停止了支持，UBO可以不阉割的过渡到MV3。而Firefox的插件支持依然优秀，firefox of Android甚至有专用的插件体系，并且支持UBO。而mozilla的MV3运行到现在依然好好的，加回`webRequest` API完全不影响MV3。

所有我认为善意解读，是不生效的对于Google来说，它明白这么做会怎么样，但Google还是砍掉了`webRequest` API **这就是在技术进步中夹带私货。**

#### 这么做的影响
Google的行为导致所有依赖Chromium的下游浏览器都必须跟着当太监，无论是单独留下MV2，还是复刻mozilla在Gecko的行为都需要更改Chromium源代码，这需要巨大的精力。尤其对于很多一人计划，几乎不可能。

对于本身就看广告拦截器不爽的厂商太好了，比如Microsoft非常开心的宣布Edge会跟进。而Brave则表示会尽量支持MV2，但Brave又不一样Brave的拦截是直接在引擎里面的，用的是`adblock-rust`。对于个人开发者就是很难受了——如果不想跟着Google当太监，你要不用`adblock-rust`要不就改自己内核。而不是每一个开发者都有Brave的团队和盈利能力。

### 现在怎么办？
当然是推荐更换Firefox，事实上Firefox不弱于Chrome。
![mozilla价值—造反有理.png](https://box.pgntgz.org/posts/v3/mozilla%E4%BB%B7%E5%80%BC%E2%80%94%E9%80%A0%E5%8F%8D%E6%9C%89%E7%90%86.webp)<center>*图 ：mozilla曾用的宣传语——造反有理*</center>

我从使用电脑时就在用Chrome，有很强的惯性，但是我还是换了Firefox——Firefox不弱，在性能上并没有啥明显的落后，比如在内存管理上更为保守和高效。在开启大量标签页的场景下，整体系统内存占用通常显著低于 Chromium，多任务处理更为轻盈。

具体到场景firefox很可能更适合你，比如说如果你用GNU/Linux，FIrefox有原生的Wayland，chrome用的是XWayland经常抽风，所有我干脆用的Chrome-bate（如果不是agy依赖我真想完全删除它）

我曾经最大的顾虑是我想要Google的同步，但是实际上mozilla同步更加隐私（Firefox密码工具默认开启了E2EE，Google需要手动）而且mozilla服务目前好像还没有被GFW屏蔽。包括密码，书签和浏览器扩展。

如果必须要用chrome可以尝试UBO为之开发的阉割版[ublock origin lite](https://chromewebstore.google.com/detail/ublock-origin-lite/ddkjiahejlhfcafbddmgiahcphecmpfh)但是UBO的开发者明确说了UOBL就是弱于UBO：

[^7]
> - Cannot use all filter lists simultaneously (rule limits apply)  
>     不能同时使用所有过滤器列表（规则限制适用）
> - No cosmetic filtering in the default mode  
>     默认模式下没有外观过滤
> - No scriptlet injection by default  
>     默认情况下没有 scriptlet 注入
> - Limited dynamic filtering capabilities  
>     有限的动态过滤能力
> - Requires broader host permissions upfront  
>     需要更广泛的主机权限



[^1]: [来源](https://www.ithome.com/0/974/468.htm)

[^2]: [来源](https://www.ft.com/content/80a8ce54-a61d-11e4-9bd3-00144feab7de?syn-25a6b1a6=1)

[^3]: [来源](https://www.businessinsider.com/evidon-sells-ghostery-data-to-advertisers-2013-6)

[^4]: [来源](https://www.ft.com/content/80a8ce54-a61d-11e4-9bd3-00144feab7de?syn-25a6b1a6=1)

[^5]: [来源](https://github.com/gorhill/uBlock/wiki/Privacy-policy)

[^6]: [来源](https://arstechnica.com/information-technology/2016/01/mozilla-co-founder-unveils-brave-a-web-browser-that-blocks-ads-by-default/)

[^7]: [来源](https://ublockorigin.com/)
