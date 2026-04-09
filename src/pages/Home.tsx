import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { Github, Linkedin, Mail, Code, Database, BarChart3, Server, FileText, Network, Brain, Gamepad2, Activity, Droplets, Globe } from 'lucide-react';

// 课程数据
const courses = [
  {
    id: 1,
    title: 'Python基础',
    description: 'Python编程语言的基础知识和应用',
    icon: <Code className="w-6 h-6" />
  },
  {
    id: 2,
    title: '数据分析技术',
    description: '使用Python进行数据分析的核心技术',
    icon: <BarChart3 className="w-6 h-6" />
  },
  {
    id: 3,
    title: '数据采集与处理',
    description: '网络数据采集和数据预处理技术',
    icon: <FileText className="w-6 h-6" />
  },
  {
    id: 4,
    title: '供应链数据分析',
    description: '供应链管理中的数据分析应用',
    icon: <Network className="w-6 h-6" />
  },
  {
    id: 5,
    title: '数据库原理与应用',
    description: '数据库系统的基本原理和实际应用',
    icon: <Database className="w-6 h-6" />
  },
  {
    id: 6,
    title: '商务数据分析基础',
    description: '商务领域中的数据分析方法和工具',
    icon: <Server className="w-6 h-6" />
  }
];

// 技能数据
const skills = [
  { name: 'Python', level: 85 },
  { name: 'SQL', level: 75 },
  { name: 'Excel', level: 80 },
  { name: '数据可视化', level: 70 },
  { name: '机器学习', level: 60 },
  { name: 'Web开发', level: 65 }
];

// 兴趣爱好数据
const hobbies = [
  {
    id: 1,
    title: 'AI编程',
    description: '探索人工智能的无限可能，用代码创造智能未来',
    icon: <Brain className="w-8 h-8" />,
    tags: ['Python', 'Machine Learning', 'Deep Learning']
  },
  {
    id: 2,
    title: '中国象棋',
    description: '运筹帷幄，决胜千里，在棋盘上体验战略与智慧的交锋',
    icon: <Gamepad2 className="w-8 h-8" />,
    tags: ['智慧博弈', '战略思维', '传统文化']
  },
  {
    id: 3,
    title: '围棋',
    description: '黑白之间，纵横十九道，感受东方智慧的深邃与博大',
    icon: <Gamepad2 className="w-8 h-8" />,
    tags: ['策略', '专注力', '耐心']
  },
  {
    id: 4,
    title: '羽毛球',
    description: '挥拍汗水，享受速度与激情的运动乐趣',
    icon: <Activity className="w-8 h-8" />,
    tags: ['反应速度', '协调性', '耐力']
  },
  {
    id: 5,
    title: '游泳',
    description: '在水中自由穿梭，感受水的浮力与力量的和谐',
    icon: <Droplets className="w-8 h-8" />,
    tags: ['全身锻炼', '心肺功能', '意志力']
  }
];

export default function Home() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  // 初始化Three.js背景
  useEffect(() => {
    if (!canvasRef.current) return;
    
    try {
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
      const renderer = new THREE.WebGLRenderer({ canvas: canvasRef.current, alpha: true });
      renderer.setSize(window.innerWidth, window.innerHeight);
      
      // 创建粒子
      const particlesGeometry = new THREE.BufferGeometry();
      const particlesCount = 1000;
      
      const posArray = new Float32Array(particlesCount * 3);
      
      for (let i = 0; i < particlesCount * 3; i++) {
        posArray[i] = (Math.random() - 0.5) * 5;
      }
      
      particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
      
      const particlesMaterial = new THREE.PointsMaterial({
        size: 0.005,
        color: 0x00d4ff
      });
      
      const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
      scene.add(particlesMesh);
      
      camera.position.z = 2;
      
      // 动画
      const animate = () => {
        requestAnimationFrame(animate);
        
        particlesMesh.rotation.y += 0.001;
        
        renderer.render(scene, camera);
      };
      
      animate();
      
      // 响应窗口大小变化
      const handleResize = () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      };
      
      window.addEventListener('resize', handleResize);
      
      return () => {
        window.removeEventListener('resize', handleResize);
        renderer.dispose();
        particlesGeometry.dispose();
        particlesMaterial.dispose();
      };
    } catch (error) {
      console.error('WebGL initialization failed:', error);
      // WebGL不可用时，不做任何处理，页面仍能正常显示
    }
  }, []);
  
  return (
    <div className="min-h-screen bg-[#050b14] text-white overflow-hidden relative">
      {/* Three.js背景 */}
      <canvas ref={canvasRef} className="fixed top-0 left-0 w-full h-full z-0" />
      
      {/* 主内容 */}
      <div className="relative z-10">
        {/* 导航栏 */}
        <nav className="container mx-auto px-4 py-6 flex justify-between items-center">
          <div className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
            徐梓豪的技术主页
          </div>
          <div className="flex space-x-8">
            <a href="#about" className="text-gray-300 hover:text-blue-400 transition-colors">关于我</a>
            <a href="#courses" className="text-gray-300 hover:text-blue-400 transition-colors">课程</a>
            <a href="#skills" className="text-gray-300 hover:text-blue-400 transition-colors">技能</a>
            <a href="#hobbies" className="text-gray-300 hover:text-blue-400 transition-colors">兴趣爱好</a>
            <a href="#contact" className="text-gray-300 hover:text-blue-400 transition-colors">联系</a>
          </div>
        </nav>
        
        {/* 关于我区域 */}
        <section id="about" className="container mx-auto px-4 py-20">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-2">ABOUT ME</h2>
            <h3 className="text-2xl font-semibold text-blue-400">关于我</h3>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-400 to-purple-500 mx-auto mt-4"></div>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-[#0a1929] to-[#1a103d] rounded-2xl p-8 border border-blue-500/20 shadow-lg shadow-blue-500/10">
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 rounded-full bg-blue-500 flex items-center justify-center mr-6">
                  <span className="text-2xl font-bold">GD</span>
                </div>
                <div>
                  <h3 className="text-2xl font-semibold">徐梓豪</h3>
                  <p className="text-gray-400">广东科学技术职业学院 · 商学院 · 商务数据分析与应用专业</p>
                  <p className="text-gray-500 text-sm mt-1">指导老师：操龙国</p>
                  <p className="text-gray-500 text-sm">邮箱联系：xx.com</p>
                </div>
              </div>
              
              <p className="text-gray-300 mb-8">
                我是一名热爱技术与数据的学习者，专注于商务数据分析与应用领域。在学习过程中，我不仅掌握了数据分析的核心技能，还对AI编程产生了深厚的兴趣。我相信数据驱动的决策能够改变世界，而技术是实现这一目标的强大工具。
              </p>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-blue-900/20 rounded-lg p-4 text-center">
                  <div className="text-blue-400 mb-2">数据分析</div>
                </div>
                <div className="bg-blue-900/20 rounded-lg p-4 text-center">
                  <div className="text-blue-400 mb-2">AI编程</div>
                </div>
                <div className="bg-blue-900/20 rounded-lg p-4 text-center">
                  <div className="text-blue-400 mb-2">数据可视化</div>
                </div>
                <div className="bg-blue-900/20 rounded-lg p-4 text-center">
                  <div className="text-blue-400 mb-2">商务智能</div>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        {/* 课程展示区 */}
        <section id="courses" className="container mx-auto px-4 py-20">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-2">COURSES</h2>
            <h3 className="text-2xl font-semibold text-blue-400">课程信息</h3>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-400 to-purple-500 mx-auto mt-4"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course) => (
              <div key={course.id} className="bg-gradient-to-br from-[#0a1929] to-[#1a103d] rounded-xl p-6 border border-blue-500/20 hover:border-blue-400/40 transition-all transform hover:scale-105 hover:shadow-lg hover:shadow-blue-500/10">
                <div className="mb-4 p-3 bg-blue-900/30 rounded-full inline-block text-blue-400">
                  {course.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2">{course.title}</h3>
                <p className="text-gray-400 text-sm">{course.description}</p>
                <div className="mt-6">
                  <a href="#" className="text-blue-400 hover:text-blue-300 flex items-center text-sm">
                    查看详情 <span className="ml-2">→</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>
        
        {/* 技能展示区 */}
        <section id="skills" className="container mx-auto px-4 py-20 bg-gradient-to-b from-[#050b14] to-[#0a1929]">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-2">SKILLS</h2>
            <h3 className="text-2xl font-semibold text-blue-400">专业技能</h3>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-400 to-purple-500 mx-auto mt-4"></div>
          </div>
          
          <div className="max-w-4xl mx-auto">
            {skills.map((skill, index) => (
              <div key={index} className="mb-6">
                <div className="flex justify-between mb-2">
                  <span className="text-gray-300">{skill.name}</span>
                  <span className="text-blue-400">{skill.level}%</span>
                </div>
                <div className="w-full bg-gray-800 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all duration-1000 ease-out"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </section>
        
        {/* 兴趣爱好区 */}
        <section id="hobbies" className="container mx-auto px-4 py-20">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-2">MY HOBBIES</h2>
            <h3 className="text-2xl font-semibold text-blue-400">兴趣爱好</h3>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-400 to-purple-500 mx-auto mt-4"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {hobbies.map((hobby) => (
              <div key={hobby.id} className="bg-gradient-to-br from-[#0a1929] to-[#1a103d] rounded-xl p-6 border border-blue-500/20">
                <div className="text-blue-400 mb-4">
                  {hobby.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2">{hobby.title}</h3>
                <p className="text-gray-400 text-sm mb-4">{hobby.description}</p>
                <div className="flex flex-wrap gap-2">
                  {hobby.tags.map((tag, index) => (
                    <span key={index} className="text-xs bg-blue-900/30 text-blue-400 px-2 py-1 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
        
        {/* 联系区域 */}
        <section id="contact" className="container mx-auto px-4 py-20 bg-gradient-to-b from-[#0a1929] to-[#050b14]">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-2">CONTACT</h2>
            <h3 className="text-2xl font-semibold text-blue-400">联系我</h3>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-400 to-purple-500 mx-auto mt-4"></div>
          </div>
          
          <div className="flex flex-col items-center">
            <p className="text-gray-300 mb-8 text-center max-w-2xl">
              如果您对我的专业技能或课程有任何疑问，欢迎随时联系我。
            </p>
            <div className="flex space-x-6">
              <a href="#" className="p-3 bg-blue-900/30 rounded-full hover:bg-blue-800/40 transition-all text-blue-400">
                <Mail className="w-6 h-6" />
              </a>
              <a href="#" className="p-3 bg-blue-900/30 rounded-full hover:bg-blue-800/40 transition-all text-blue-400">
                <Github className="w-6 h-6" />
              </a>
              <a href="#" className="p-3 bg-blue-900/30 rounded-full hover:bg-blue-800/40 transition-all text-blue-400">
                <Linkedin className="w-6 h-6" />
              </a>
            </div>
          </div>
        </section>
        
        {/* 页脚 */}
        <footer className="container mx-auto px-4 py-8 border-t border-blue-900/30">
          <div className="text-center text-gray-500">
            <p>© 2026 徐梓豪的技术主页</p>
            <p className="mt-2">广东科学技术职业学院商务数据分析与应用专业</p>
          </div>
        </footer>
      </div>
    </div>
  );
}