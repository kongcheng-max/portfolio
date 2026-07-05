const PROJECTS = [
  {
    id: 'officetool',
    name: 'OfficeTool',
    subtitle: '企业级私有化文档智能问答系统',
    letter: 'O',
    repo: 'https://github.com/kongcheng-max/OfficeTool2.0',
    tags: ['FastAPI', 'React 18', 'PostgreSQL', 'Milvus', 'Neo4j', 'Elasticsearch', 'Docker'],
    description:
      '全栈独立开发。四层架构（前端/后端/数据层/模型层），8 个服务 Docker Compose 编排。自研混合检索 RAG 管线：向量检索 + BM25 + 知识图谱，RRF 融合排序。文档智能入库管道：分块→实体抽取→向量化→多库存储，支持 10+ 格式含 OCR。SSE 流式问答、查询改写、答案溯源与 G6 知识图谱可视化。',
  },
  {
    id: 'personalchief',
    name: 'PersonalChief',
    subtitle: 'AI 私厨管家',
    letter: 'P',
    repo: 'https://github.com/kongcheng-max/PersonalChief',
    tags: ['FastAPI', 'React 19', 'LangChain', 'LangGraph', 'Qwen', 'Tavily', 'OSS'],
    description:
      '基于 LangChain + LangGraph 构建多模态 AI Agent。集成 Qwen 视觉模型实现食材图片识别，结合 Tavily Search 联网检索真实菜谱。SSE 流式对话、打字机特效、SQLite 多轮对话记忆与 Agent 工具调用过程可视化。React 19 + Tailwind CSS v4 前端，响应式布局，支持图片粘贴上传。',
  },
  {
    id: 'noteexam',
    name: 'NoteExam',
    subtitle: 'AI 智能出题小程序',
    letter: 'N',
    repo: 'https://github.com/kongcheng-max/NoteExam2.0',
    tags: ['Python', 'FastAPI', 'React', 'Taro', 'DeepSeek'],
    description:
      '基于 DeepSeek 构建两阶段 AI 出题流水线：知识提取 + 6 题型/3 难度可控生成，AI 辅助容错 JSON 解析确保产出稳定。百度 OCR + PyMuPDF 双引擎自适应降级，支持文字/图片/PDF 三种输入。FastAPI + React 全栈架构，实现在线答题评分、错题分析与学习报告，集成 PWA 离线支持。Taro 跨端框架构建微信小程序，API 零改动适配 Web+小程序双端。',
  },
]

function ProjectCard({ project }) {
  return (
    <a
      href={project.repo}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border-card)',
        borderRadius: '4px',
        overflow: 'hidden',
        transition: 'transform 400ms ease, border-color 400ms ease, box-shadow 400ms ease',
        display: 'flex',
        flexDirection: 'column',
        textDecoration: 'none',
        color: 'inherit',
        cursor: 'pointer',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-6px)'
        e.currentTarget.style.borderColor = 'var(--border-hover)'
        e.currentTarget.style.boxShadow = '0 20px 60px rgba(0,0,0,0.5)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)'
        e.currentTarget.style.borderColor = 'var(--border-card)'
        e.currentTarget.style.boxShadow = 'none'
      }}
    >
      {/* Card image placeholder — dark gradient with project letter */}
      <div
        style={{
          height: '240px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: `
            radial-gradient(circle at 60% 30%, rgba(59,130,246,0.08) 0%, transparent 60%),
            linear-gradient(135deg, #0a0a0a 0%, #111 50%, #0a0a0a 100%)
          `,
          borderBottom: '1px solid var(--border-subtle)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Abstract grid lines background */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px',
          }}
        />
        <span
          style={{
            position: 'relative',
            fontSize: '72px',
            fontWeight: 200,
            color: 'rgba(255,255,255,0.15)',
            zIndex: 1,
          }}
        >
          {project.letter}
        </span>
      </div>

      {/* Card body */}
      <div style={{ padding: '32px', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <h3
          style={{
            fontSize: '24px',
            fontWeight: 500,
            letterSpacing: '-0.5px',
            marginBottom: '4px',
          }}
        >
          {project.name}
        </h3>
        <p
          style={{
            fontSize: '14px',
            color: 'var(--text-secondary)',
            marginBottom: '16px',
          }}
        >
          {project.subtitle}
        </p>

        {/* Tech tags */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '8px',
            marginBottom: '20px',
          }}
        >
          {project.tags.map((tag) => (
            <span
              key={tag}
              style={{
                display: 'inline-block',
                padding: '3px 10px',
                fontSize: '11px',
                letterSpacing: '1px',
                color: 'var(--text-muted)',
                border: '1px solid var(--border-card)',
                borderRadius: '2px',
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        <p
          style={{
            fontSize: '14px',
            color: 'var(--text-secondary)',
            lineHeight: 1.8,
            flex: 1,
          }}
        >
          {project.description}
        </p>

        {/* GitHub link indicator */}
        <div
          style={{
            marginTop: '24px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '13px',
          }}
          className="project-card-link-group"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
            <path
              fillRule="evenodd"
              d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"
            />
          </svg>
          <span>GitHub</span>
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="project-card-link-arrow"
          >
            <line x1="7" y1="17" x2="17" y2="7" />
            <polyline points="7 7 17 7 17 17" />
          </svg>
        </div>
      </div>
    </a>
  )
}

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      style={{
        position: 'relative',
        padding: 'var(--section-padding)',
        background: 'var(--bg-secondary)',
      }}
    >
      {/* Top edge — blend from previous section */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '120px',
          background: 'linear-gradient(to bottom, var(--bg-primary) 0%, transparent 100%)',
          pointerEvents: 'none',
          zIndex: 1,
        }}
      />
      <div className="container">
        <p className="section-label reveal">Projects</p>

        <h2
          className="reveal"
          style={{
            fontSize: 'clamp(32px, 4vw, 48px)',
            fontWeight: 300,
            letterSpacing: '-1px',
            marginBottom: '64px',
          }}
        >
          精选项目
        </h2>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '32px',
          }}
        >
          {PROJECTS.map((project) => (
            <div key={project.id} className="reveal">
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      </div>

      {/* Bottom fade — blend into next section */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '120px',
          background: 'linear-gradient(to top, var(--bg-primary) 0%, transparent 100%)',
          pointerEvents: 'none',
          zIndex: 1,
        }}
      />
    </section>
  )
}
