import { friends, newFriends, grownups, cloverRules } from '../data/characters.js';
import { asset } from '../utils/asset.js';
import { escapeHTML } from '../utils/dom.js';
import { icon } from '../utils/icons.js';
import { site } from '../data/site.js';

const profile = (friend, index) => {
  const reverse = index % 2 === 1;
  return `
    <article class="profile ${reverse ? 'profile--reverse' : ''}" id="${friend.id}" style="--profile-color:${friend.color};--profile-soft:${friend.soft}">
      <figure class="profile__portrait">
        <span class="profile__number">${String(index + 1).padStart(2, '0')}</span>
        <img src="${asset(friend.image)}" alt="${escapeHTML(friend.alt)}" width="900" height="1200" loading="lazy" />
        <figcaption>${friend.english ? `${friend.english} · ${friend.name}` : friend.name}</figcaption>
      </figure>
      <div class="profile__content">
        <div class="profile__topline">
          <span class="tag" style="--tag-color:${friend.color};--tag-soft:${friend.soft}">${friend.badge}</span>
          <span>${friend.role}</span>
        </div>
        <h2>${friend.name}<small>${friend.english ? `${friend.english} · ` : ''}${friend.age}</small></h2>
        <p class="profile__tagline">“${escapeHTML(friend.tagline)}”</p>
        <p class="profile__description">${escapeHTML(friend.description)}</p>
        <ul class="trait-list" aria-label="${friend.name}的性格关键词">
          ${friend.traits.map((trait) => `<li>${trait}</li>`).join('')}
        </ul>
        <div class="profile__details">
          <div><span>喜欢</span><p>${friend.likes.join(' · ')}</p></div>
          <div><span>擅长</span><p>${escapeHTML(friend.strengths)}</p></div>
          <div><span>还在练习</span><p>${escapeHTML(friend.weakness)}</p></div>
        </div>
        <blockquote class="profile__quote">${icon('quote')}<p>“${escapeHTML(friend.quote)}”</p></blockquote>
        <div class="profile__footer">
          <span class="profile__stories">${friend.appears}</span>
          <a class="text-link" href="#/stories?q=${encodeURIComponent(friend.name)}">在故事里找${friend.name} ${icon('arrowRight')}</a>
        </div>
      </div>
    </article>
  `;
};

const leafMap = [
  { name: '找步点', owner: '于佳宜 · 南江大学', color: '#A9852D', soft: '#F7F0DC' },
  { name: '拆步', owner: '秦朗 · 省城理工', color: '#567D8C', soft: '#EAF1F3' },
  { name: '记账', owner: '王恒之 · 北京', color: '#4F6B7A', soft: '#F7F0DC' },
  { name: '递手', owner: '何棠 · 省城体院', color: '#B0722F', soft: '#F8EEDF' }
];

export const charactersPage = {
  title: '新朋友，老朋友',
  description: '认识南江大学新闻学 2038 级 1 班的于佳宜、402 宿舍的邱天、温以宁、苏晚，班长陈屿、体育委员邵一舟、校报新干事祝小满，已毕业的编辑白露，还有只在群视频和寒暑假里出现的四叶草老队员，与《佳宜时光》大学篇的大人们。',
  render: () => `
    <div class="page page--characters">
      <section class="characters-hero">
        <div class="page-shell characters-hero__inner">
          <div class="characters-hero__text">
            <p class="eyebrow"><span class="eyebrow__line"></span>${site.school} · ${site.className}</p>
            <h1>四张床，一个群</h1>
            <p class="characters-hero__subtitle">三月四日，于佳宜跟着返校的高铁回到南江。梅园 7 栋 402 的钥匙她已经用了第三个学期，可门一开，四个人又都变了一点：重庆的邱天开始做人物专访，苏州的温以宁把作业当作品做，兰州的苏晚当了摄影组组长。宿舍楼下那棵玉兰又开，白得像去年的同一场雪；校报编辑部那盏灯还亮着，只是白露的位置空了一年，桌上多了一个骑旧二八自行车的祝小满；四叶草六个人散在四座城市，只在每周日晚八点和寒暑假里出现。</p>
            <div class="characters-hero__meta">
              <span>${icon('clover')} 新集合点：每周日晚八点，群视频</span>
              <span>${icon('user')} 队长：还是轮值</span>
            </div>
            <a class="button button--primary" href="#/stories/1">读《春节》 ${icon('arrowRight')}</a>
            <p class="characters-hero__note">那天家里的年夜饭摆了两桌，奶奶坐主位，弟弟倒饮料洒了半杯。初二被亲戚问了三次“有没有对象”，她第一次学会不躲，笑着说“还没到那一步”。返校那天站台上人多，妈妈往箱子里塞了两袋炸丸子，塞到拉链差点拉不上。</p>
          </div>
          <div class="characters-hero__collage" aria-label="402 宿舍与 1 班的朋友们">
            ${friends
              .map(
                (friend, index) => `<div class="collage-card collage-card--${index + 1}" style="--collage-color:${friend.color};--collage-soft:${friend.soft}">
                  <img src="${asset(friend.image)}" alt="${escapeHTML(friend.alt)}" width="900" height="1200" fetchpriority="${index < 2 ? 'high' : 'auto'}" />
                  <span>${friend.name}</span>
                </div>`
              )
              .join('')}
            <span class="characters-hero__badge">${icon('clover')} 402 · 南江</span>
          </div>
        </div>
      </section>

      <div class="page-shell page-shell--narrow">
        <section class="characters-intro">
          <p class="characters-intro__lead">大二下的功课不是被人带着走，是学会担事。带一个新人采访只是第一步；换届之后，稿子出了错签字的是你，新人想退留人的也是你。一次选题会上的分歧，一场站上台的竞选，一篇改了十一遍才见报的深度稿，一把交接到手里很久的钥匙——路已经走得熟了，难的是走在前面，给后面的人留一盏灯。</p>
          <p>1 班四十个人，如今叫得出大半。陈屿把班级的事做得更松也更稳，把活分出去，自己只兜底；邵一舟的体育稿越写越细，能写对败者的表情；祝小满四月里第一次独立采访，佳宜退到两米外，一句话不插。旧人没有退场：白露出差回校一次，红笔还在；商老师六月退休，最后一课讲的是一九八七年他被人赶出来的那次采访。新朋友是每天一起走路的人，老朋友是隔着几百公里也能听出你声音闷的人——两种都得有，大学才立得住。</p>
        </section>

        <section class="profiles" aria-label="402 宿舍、1 班与校报的朋友们">
          ${[...friends, ...newFriends].map((friend, index) => profile(friend, index)).join('')}
        </section>

        <section class="grownups-section" aria-labelledby="grownups-title">
          <div class="section-heading">
            <p class="eyebrow"><span class="eyebrow__line"></span>故事里的大人</p>
            <h2 id="grownups-title">他们也在慢慢学着当大人</h2>
            <p>上了大学，家里的大人退到了电话那头。妈妈五一来了学校，在宿舍摸了一圈被子的厚度，什么也没说；爸爸七月在站台接过箱子，只说两个字“沉了”；奶奶不问成绩，只问“晚饭吃了吗”。身边的大人也换了面孔：方老师办公室的门永远开着，桌上的铁盒从桂花糖换成了话梅；商老师六月退休，最后一课没讲课文，讲了三十年前的一次失败；老图书馆的顾老师干了四十一年，把一辈子的借书卡捐了；宿管刘阿姨记得每个晚归的名字，毕业季收钥匙收到手抖。郑老师还在高中，看见稿子见报，只回了三个字：看见了。</p>
          </div>
          <div class="grownups-grid">
            ${grownups
              .map(
                (grownup) => `
              <article class="grownup-card" style="--grownup-color:${grownup.color};--grownup-soft:${grownup.soft}">
                <span class="grownup-card__avatar">${grownup.initial}</span>
                <div>
                  <span class="grownup-card__role">${grownup.role}</span>
                  <h3>${grownup.name}</h3>
                  <p>${escapeHTML(grownup.description)}</p>
                  <div class="grownup-card__likes">${grownup.likes.map((like) => `<span>${like}</span>`).join('')}</div>
                </div>
              </article>
            `
              )
              .join('')}
          </div>
        </section>

        <section class="clover-rules" aria-labelledby="clover-rules-title">
          <div class="clover-rules__visual">
            <img src="${asset('images/scenes/magnolia.webp')}" alt="二月末的大学宿舍楼下，一树白玉兰开在灰色楼墙前，地上还有未干的水洼，冷风里一点暖光" width="1024" height="768" loading="lazy" />
            <span class="clover-rules__stamp">${icon('clover')} 新抄</span>
          </div>
          <div class="clover-rules__content">
            <p class="eyebrow"><span class="eyebrow__line"></span>人民公园 · 老槐树</p>
            <h2 id="clover-rules-title">四叶草新约</h2>
            <p class="clover-rules__note">这是四叶草那张作业纸的第七代抄本：初一写的原版，高一开学定下，高三修订，大一上添了“各自把各自的日子过好”，大一下又添了“寒暑假必聚，能到的都到”，大二上补了一句“报喜也报忧”。纸换了六回，条数越改越少，可指头还是那几根：隔着屏幕，也要举一下。</p>
            <ol class="rules-list">
              ${cloverRules.map((rule, index) => `<li><span>${String(index + 1).padStart(2, '0')}</span><p>${rule}</p></li>`).join('')}
            </ol>
            <a class="text-link" href="#/stories/35">读《二十岁》 ${icon('arrowRight')}</a>
          </div>
        </section>

        <section class="leaf-map-section" aria-labelledby="leaf-map-title">
          <div class="section-heading">
            <p class="eyebrow"><span class="eyebrow__line"></span>四面八方</p>
            <h2 id="leaf-map-title">每片叶子，落在不同的城市</h2>
            <p>一片在南江的梧桐道，一片在省城的跑道，一片在北京的天桥，一片在省城理工的实验室。课间十分钟再也跨不过两座城，可每片叶子带的那个词没变：佳宜还是那个找步点的人，何棠递手，恒之记账，秦朗把每一步拆开。新朋友也有自己的词：邱天先开口，温以宁把颜色调准，苏晚把光等对，陈屿把事情做完，邵一舟把话问出口，祝小满把没人问的人写下来。</p>
          </div>
          <div class="leaf-map">
            ${leafMap
              .map(
                (leaf) => `<div class="leaf-map__item" style="--leaf-color:${leaf.color};--leaf-soft:${leaf.soft}">
                  ${icon('leaf')}
                  <strong>${leaf.name}</strong>
                  <span>${leaf.owner}</span>
                </div>`
              )
              .join('')}
          </div>
        </section>

        <aside class="characters-cta">
          <span class="characters-cta__icon">${icon('sparkle')}</span>
          <div>
            <h2>轮到你说了算的时候，先想想谁还在等你说话</h2>
            <p>从正月初一的年夜饭，写到七月十日二十岁的生日。${site.storyCount} 篇日记都按日期排好了，先从第 1 篇读起吧。</p>
            <div class="characters-cta__actions">
              <a class="button button--primary" href="#/stories">打开故事书架</a>
              <a class="button button--ghost" href="#/about">了解整个系列 ${icon('arrowRight')}</a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  `
};
