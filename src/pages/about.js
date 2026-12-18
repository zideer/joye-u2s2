import { chapters } from '../data/chapters.js';
import { site, seriesPlan } from '../data/site.js';
import { getStoriesByChapter } from '../data/stories/index.js';
import { asset } from '../utils/asset.js';
import { escapeHTML } from '../utils/dom.js';
import { icon } from '../utils/icons.js';

const principles = [
  {
    icon: 'clover',
    title: '原创，是第一原则',
    text: '南江大学、于佳宜、邱天、温以宁、苏晚、陈屿、邵一舟、祝小满、白露，以及这个系列里的每一个小故事，都是为它独立创作的。不复制、不模仿、不仿写任何已有文学作品的人物关系、标志性语言、口头禅与具体情节，也不使用任何已有作品的插画或角色形象。'
  },
  {
    icon: 'leaf',
    title: '成长藏在很小的事情里',
    text: '一把交接到手里很久的编辑部钥匙、一本从学姐传到学妹的采访本、一封从江州寄来的纸信。故事不追求惊天动地的转折，而是把一天认真看完：一个十九岁的女孩是怎么从“被带着走”，走到“轮到我担着了”的。'
  },
  {
    icon: 'heart',
    title: '不把孩子写成小大人',
    text: '佳宜会着急、会嫉妒、会在新人说要退的那天晚上在楼梯间坐半宿，第二天又把稿子摊开重新改。大人也会犯错：商老师说了一辈子“写你看见的”，自己退休那天却把最后一课的书落在了讲台上；宿管刘阿姨记得每个晚归的名字，却总把儿子的生日记错一天；白露改稿时很凶，可也会在出差回校那天，只说一句“还行”就走。每个人都在自己的速度里长大。'
  },
  {
    icon: 'book',
    title: '给亲子共读留位置',
    text: '每篇故事后的两个问题，不是阅读理解考试。参考答案只是给大人的扶手，真正重要的，是孩子说出的那个也许完全不同、却属于他自己的答案。'
  }
];

const catalog = () => `
  <div class="catalog">
    ${chapters
      .map(
        (chapter) => `
      <details class="catalog__chapter" style="--catalog-color:${chapter.color};--catalog-soft:${chapter.soft}">
        <summary>
          <span class="catalog__num">第 ${chapter.id} 章</span>
          <span class="catalog__title">${chapter.title}</span>
          <span class="catalog__range">${chapter.range} · ${getStoriesByChapter(chapter.id).length} 篇</span>
          <span class="catalog__toggle">${icon('chevronDown')}</span>
        </summary>
        <ol class="catalog__list">
          ${getStoriesByChapter(chapter.id)
            .map(
              (story) => `<li><a href="#/stories/${story.id}"><span>${String(story.id).padStart(2, '0')}</span>${escapeHTML(story.title)}</a></li>`
            )
            .join('')}
        </ol>
      </details>
    `
      )
      .join('')}
  </div>
`;

const sceneGallery = site.sceneGallery;

const faqs = site.faqs;

export const aboutPage = {
  title: '关于这个系列',
  description: '《佳宜时光》的创作手记：世界观、创作原则、U2-S2 目录、大学八学期计划，以及这个纯静态网站的制作方式。',
  render: () => `
    <div class="page page--about">
      <section class="about-hero">
        <div class="page-shell about-hero__inner">
          <div class="about-hero__text">
            <p class="eyebrow"><span class="eyebrow__line"></span>关于这个系列</p>
            <h1>一个普通女孩，<br />不普通的成长。</h1>
            <p class="about-hero__lead">《佳宜时光》是一套原创中文青少年校园成长故事。幼儿园、小学、初中、高中的四十二册已经完结，大学篇继续往下长：十九岁的于佳宜回到南江大学，带着 ${site.storyCount} 篇新的日记，走进大二下学期。正月初一的年夜饭摆了两桌，初二被亲戚问了三次“有没有对象”；三月返校，玉兰又开，女生节的横幅把 402 写进操场；校报换届的风声起来，选题会上祝小满跟部长顶了两句；四月去老街，围挡拆了，新楼起了三层；五月父母带着弟弟第一次来南江，白露出差回校，那篇改了十一遍的深度稿上了《南江日报》；六月商老师退休，毕业季送走老部长，交接那天她把编辑部的钥匙握了很久；七月回家，老槐树下七个老朋友重聚，二十岁生日插着“2”和“0”两根蜡烛。这个学期她要学会的是：轮到你说了算的时候，先想想谁还在等你说话。</p>
            <div class="about-hero__meta">
              <span>${icon('book')} ${site.semesterCode} · ${site.storyCount} 篇</span>
              <span>${icon('user')} ${site.ageRange}</span>
              <span>${icon('clover')} ${site.school} · ${site.className}</span>
            </div>
          </div>
          <figure class="about-hero__image">
            <img src="${asset('images/scenes/clover-still-life.webp')}" alt="木桌上摊开的日记本、四叶草、铅笔和一杯热牛奶" width="1024" height="768" fetchpriority="high" />
            <figcaption>${icon('sun')} 一本日记，一支铅笔，一整个学期。</figcaption>
          </figure>
        </div>
      </section>

      <div class="page-shell page-shell--narrow">
        <section class="about-section" id="world">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>世界观的起点</p>
            <h2>如果学校是一张地图</h2>
          </div>
          <div class="worldview-grid">
            <article class="worldview-card">
              <span class="worldview-card__icon">${icon('home')}</span>
              <h3>${site.school}</h3>
              <p>一所没有围墙的大学：东门的两公里梧桐道、三栋教学楼、一个带看台的操场、一座老图书馆。大二下的故事从“位置”开始：玉兰又开了一树，可这一次她不再只是站在花树下看的人；换届的会议室里多了一把椅子，椅子上坐着的就是她。这里很大，大到一学期也走不完；也大到容得下一个二十岁的人，先担下一件难事，再学会把它交出去。</p>
            </article>
            <article class="worldview-card">
              <span class="worldview-card__icon">${icon('clock')}</span>
              <h3>${site.semester}</h3>
              <p>故事从正月初一的年夜饭开始，到七月十日二十岁生日结束。寒假收尾，盛夏收鞘：春节、初二、同学会、元宵、行李、返校、开学、女生节、玉兰、选题会、公开课、实习、愚人节、清明、旧照片、采访本、谷雨、读书日、五一、送站、母亲节、竞选、小满、白露、见报、儿童节、芒种、端午、夏至、毕业照、交接、期末、回家、老槐树、二十岁。每个日子都按真实日期排进日记。这一册的天气也多：正月的爆竹硝烟、三月的玉兰风、四月的谷雨、五月的热与蝉试声、六月的梅雨尾巴，和一场落在七月傍晚的阵雨。</p>
            </article>
            <article class="worldview-card">
              <span class="worldview-card__icon">${icon('clover')}</span>
              <h3>新朋友、新圈子与改成周日视频的老朋友</h3>
              <p>402 的四个人已经过了“熟悉”那一关：重庆的邱天开始做人物专访，苏州的温以宁把作业当作品做，兰州的苏晚当了摄影组组长。班里的陈屿把班级的事做得更松也更稳，邵一舟的体育稿越写越有人味；校报里多了一个骑旧二八自行车的祝小满，四月里第一次独立采访，佳宜退到两米外；白露出差回校一次，红笔还在，人瘦了，只和小满说了一句话就走。四叶草没有散：何棠、秦朗、罗一鸣、江小鸥在省城，恒之在北京，佳宜在南江。联系从“天天见”变成“每周日群里见”，见面从“每月一次”变成“寒暑假一次”。这一册写的不是遗忘，是长大之后另一种更结实的在场。</p>
            </article>
          </div>
          <blockquote class="about-quote">
            “我们想记录的不是一个孩子如何变得优秀，而是一个孩子如何慢慢认识自己，也认识别人。”
            <cite>——《佳宜时光》创作组</cite>
          </blockquote>
        </section>

        <section class="about-section" id="places">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>故事发生的地方</p>
            <h2>把镜头放在小事旁边</h2>
            <p>东门的白玉兰、梅园 7 栋 402、食堂永远排队的第三个窗口、闻道楼两百人的阶梯教室、老图书馆靠窗的第三排、校报编辑部那张褪色的木桌、操场看台最后一排、老街拆了围挡的新楼盘。这些地方很普通，但一个孩子的一天，大都发生在这里。</p>
          </div>
          <div class="scene-gallery">
            ${sceneGallery
              .map(
                (scene) => `<figure class="scene-card">
                  <img src="${asset(scene.src)}" alt="${escapeHTML(scene.label)}：${escapeHTML(scene.note)}" width="1024" height="768" loading="lazy" />
                  <figcaption><strong>${scene.label}</strong><span>${scene.note}</span></figcaption>
                </figure>`
              )
              .join('')}
          </div>
        </section>

        <section class="about-section" id="principles">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>创作原则</p>
            <h2>我们认真守住的四件事</h2>
            <p>这些原则决定了故事可以写什么，也决定了什么坚决不写。</p>
          </div>
          <div class="principles-grid">
            ${principles
              .map(
                (item, index) => `<article class="principles-grid__item">
                  <span class="principles-grid__num">0${index + 1}</span>
                  <span class="principles-grid__icon">${icon(item.icon)}</span>
                  <h3>${item.title}</h3>
                  <p>${item.text}</p>
                </article>`
              )
              .join('')}
          </div>
        </section>

        <section class="about-section" id="catalog">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>${site.semesterCode} 完整目录</p>
            <h2>${site.storyCount} 篇，一次看完</h2>
            <p>${site.chapterCount} 个章节，故事按日期一段一段排好。点开任意一章，可以直接进入那一篇。</p>
          </div>
          ${catalog()}
        </section>

        <section class="about-section" id="plan">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>长期计划</p>
            <h2>十二册写完，大学从这里开始</h2>
            <p>幼儿园十二册、小学十二册（434 篇）、初中六册（210 篇）、高中六册（210 篇）已经全部完结；大学计划八个学期，跟着佳宜从十八岁走到二十二岁——老朋友们散在四座城市，靠每周日晚八点的群和一棵老槐树接着。</p>
          </div>
          <div class="series-plan">
            ${seriesPlan
              .map(
                (semester) => `<div class="series-plan__item ${semester.status === 'done' ? 'is-done' : ''}">
                  <span class="series-plan__code">${semester.code}</span>
                  <span class="series-plan__name">${semester.semester}</span>
                  <span class="series-plan__status">${semester.note}${semester.countLabel ? ` · ${semester.countLabel}` : ''}</span>
                </div>`
              )
              .join('')}
          </div>
          <p class="series-plan__note">${icon('leaf')} 幼儿园、小学、初中、高中共四十二册已经完结；大学第四册从正月的饭桌接着长——轮到你说了算的时候，先想想谁还在等你说话。</p>
        </section>

        <section class="about-section" id="site">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>关于这个网站</p>
            <h2>一个安静的纯静态小站</h2>
          </div>
          <div class="site-facts">
            <div class="site-facts__item">
              <span>${icon('book')}</span>
              <h3>不依赖后端</h3>
              <p>网站由 Vite 构建，使用原生 HTML、CSS 和 JavaScript。没有账号、数据库、追踪脚本，也没有收集任何个人信息。</p>
            </div>
            <div class="site-facts__item">
              <span>${icon('heart')}</span>
              <h3>收藏留在本地</h3>
              <p>收藏、阅读进度和字号偏好只保存在浏览器的 localStorage 中。换一台设备、换一个浏览器，它们不会跟着走。</p>
            </div>
            <div class="site-facts__item">
              <span>${icon('sun')}</span>
              <h3>所有图片都在本地</h3>
              <p>站内不引用任何外部图片链接。每张插画都以本地 WebP 文件加载，并为图片准备了替代文字与本地占位图。</p>
            </div>
            <div class="site-facts__item">
              <span>${icon('leaf')}</span>
              <h3>可以安静地读</h3>
              <p>页面照顾手机、平板与桌面，支持键盘操作和减少动效偏好。正文提供四档字号，故事默认在舒适的行宽里排版。</p>
            </div>
          </div>
          <div class="about-links">
            <a class="text-link" href="#/stories">开始读故事 ${icon('arrowRight')}</a>
            <a class="text-link" href="#/characters">认识 402 的室友与校报的新人 ${icon('arrowRight')}</a>
          </div>
        </section>

        <section class="about-section" id="faq">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>常见问题</p>
            <h2>一些被问过的问题</h2>
          </div>
          <div class="faq-list">
            ${faqs
              .map(
                (faq) => `<details class="faq-item">
                  <summary>${escapeHTML(faq.q)}<span>${icon('chevronDown')}</span></summary>
                  <p>${escapeHTML(faq.a)}</p>
                </details>`
              )
              .join('')}
          </div>
        </section>

        <section class="about-section" id="dad-note">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>写信的人</p>
            <h2>佳宜爸爸的寄语</h2>
          </div>
          <div class="dad-note">
            <div class="dad-note__portrait">
              <img src="${asset('images/characters/dad.webp')}" alt="佳宜爸爸：细框眼镜、浅蓝色连帽卫衣，手里拿着一本书，站在落满阳光的窗边微笑" width="900" height="1200" loading="lazy" />
              <span>佳宜爸爸</span>
            </div>
            <div class="dad-note__body">
              <h3 id="dad-note-title">写给佳宜，也写给正在读的你</h3>
              ${site.dadNote.map((paragraph) => `<p>${escapeHTML(paragraph)}</p>`).join('')}
              <p class="dad-note__sign">—— 佳宜爸爸</p>
            </div>
          </div>
        </section>

        <aside class="about-footer-card">
          <span class="about-footer-card__mark">${icon('clover')}</span>
          <div>
            <h2>${site.title}</h2>
            <p>${site.english} · ${site.semester} · ${site.semesterCode}</p>
            <p class="about-footer-card__small">本作品为原创虚构故事。人物、学校与事件均为创作，如有雷同纯属巧合。插画为原创 AI 生成画面，不使用任何已有出版物的插图或角色形象。</p>
            <span>© Joye's Golden Times 创作组</span>
          </div>
        </aside>
      </div>
    </div>
  `
};
