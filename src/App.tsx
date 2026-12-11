const education = [
  {
    school: '上海交通大学',
    program: '计算机科学与技术｜硕士研究生',
    period: '2018.09 --- 2021.06',
    details: [
      '研究方向：移动机器人自主导航与运动规划',
      '研究课题：复杂环境下的机器人路径规划与定位',
      '主要课程：机器人学、最优控制、计算机视觉、机器学习',
    ],
  },
  {
    school: '浙江工业大学',
    program: '自动化｜本科',
    period: '2014.09 --- 2018.06',
    details: [
      '专业课程：自动控制原理、数字信号处理、嵌入式系统',
      '获得校级优秀毕业设计',
      '参与智能移动机器人实验室项目',
    ],
  },
]

const workExperience = [
  {
    company: '星途智能科技有限公司',
    role: '高级机器人算法工程师',
    period: '2023.07 --- 至今',
    details: [
      '负责机器人全局路径规划、局部轨迹规划及运动控制模块。',
      '设计基于行为树的任务决策与异常恢复机制。',
      '优化复杂动态环境下的避障与路径跟踪算法。',
      '参与机器人软件系统架构设计及算法模块工程化。',
      '推动 AI Coding 在算法研发和代码质量分析中的应用。',
    ],
  },
  {
    company: '云智机器人科技有限公司',
    role: '机器人算法工程师',
    period: '2021.07 --- 2023.06',
    details: [
      '基于 ROS 开发机器人自主导航系统。',
      '实现多传感器融合定位及地图构建。',
      '开发差速底盘运动控制算法。',
      '完成算法在嵌入式平台上的部署与性能优化。',
    ],
  },
]

const projects = [
  {
    name: 'Autonomous Navigation System',
    chineseName: '自主导航系统',
    period: '2024.01 --- 2025.06',
    role: '核心开发',
    stack: 'ROS2、C++、Nav2',
    description:
      '面向室内移动机器人的自主导航系统，实现环境感知、定位、路径规划到运动控制的完整闭环。',
    details: [
      '基于 Nav2 构建模块化导航框架。',
      '设计全局路径规划与局部轨迹优化算法。',
      '实现动态障碍物避障及异常恢复策略。',
      '优化机器人在狭窄空间内的运动控制性能。',
    ],
  },
  {
    name: 'Intelligent Coverage Planning',
    chineseName: '智能覆盖路径规划',
    period: '2023.08 --- 2024.03',
    role: '算法负责人',
    stack: 'C++、计算几何、Coverage Planning',
    description:
      '面向室内清洁机器人的全覆盖路径规划系统，解决复杂户型、非凸区域及障碍物环境下的高效覆盖问题。',
    details: [
      '实现基于 Boustrophedon 的区域分解算法。',
      '设计清洁区域划分与清扫顺序优化策略。',
      '优化路径连接及重复覆盖问题。',
      '建立路径规划仿真与效果评估工具。',
    ],
  },
  {
    name: 'Multi-Sensor Fusion Localization',
    chineseName: '多传感器融合定位',
    period: '2022.02 --- 2023.05',
    role: '核心开发',
    stack: 'C++、EKF、IMU、Computer Vision',
    description:
      '设计面向移动机器人的多传感器融合定位系统，提高复杂环境中的定位稳定性。',
    details: [
      '设计 IMU 与视觉里程计融合框架。',
      '实现扩展卡尔曼滤波定位算法。',
      '优化运动状态估计及异常数据处理。',
      '完成算法嵌入式部署与实时性优化。',
    ],
  },
]

export default function App() {
  return (
    <>
      <header className="hero">
        <p className="hero__eyebrow">Robotics & Autonomous Systems Engineer</p>
        <h1 className="hero__name">Alex Chen（陈宇）</h1>
        <p className="hero__intro">
          专注于移动机器人自主决策、运动规划与控制系统研发，致力于将算法转化为稳定、可靠、可量产的机器人产品。
        </p>
        <ul className="hero__facts" aria-label="基本信息">
          <li>上海，中国</li>
          <li>5 年工作经验</li>
          <li>硕士研究生</li>
        </ul>
        <a className="hero__action" href="#projects">
          查看项目
        </a>
      </header>

      <main>
        <section className="section" aria-labelledby="education-title">
          <div className="section__heading">
            <p className="section__index">01</p>
            <h2 id="education-title">教育经历</h2>
          </div>
          <ol className="timeline">
            {education.map((item) => (
              <li className="timeline__item" key={item.school}>
                <div className="timeline__meta">
                  <time>{item.period}</time>
                </div>
                <div className="timeline__content">
                  <h3>{item.school}</h3>
                  <p className="timeline__subtitle">{item.program}</p>
                  <ul className="detail-list">
                    {item.details.map((detail) => (
                      <li key={detail}>{detail}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="section" aria-labelledby="experience-title">
          <div className="section__heading">
            <p className="section__index">02</p>
            <h2 id="experience-title">工作经历</h2>
          </div>
          <ol className="timeline">
            {workExperience.map((item) => (
              <li className="timeline__item" key={item.company}>
                <div className="timeline__meta">
                  <time>{item.period}</time>
                </div>
                <div className="timeline__content">
                  <h3>{item.company}</h3>
                  <p className="timeline__subtitle">{item.role}</p>
                  <ul className="detail-list">
                    {item.details.map((detail) => (
                      <li key={detail}>{detail}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="section projects" id="projects" aria-labelledby="projects-title">
          <div className="section__heading">
            <p className="section__index">03</p>
            <h2 id="projects-title">项目经历</h2>
          </div>
          <ul className="projects__list">
            {projects.map((project) => (
              <li className="project-card" key={project.name}>
                <div className="project-card__topline">
                  <p>{project.period}</p>
                  <p>{project.role}</p>
                </div>
                <h3>{project.name}</h3>
                <p className="project-card__chinese-name">{project.chineseName}</p>
                <p className="project-card__description">{project.description}</p>
                <p className="project-card__stack">
                  <span>技术栈</span>
                  {project.stack}
                </p>
                <ul className="detail-list">
                  {project.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </>
  )
}
