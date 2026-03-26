/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Network, 
  ShieldCheck, 
  Database, 
  Activity, 
  Cpu, 
  Video, 
  Server, 
  Layers, 
  Settings, 
  ChevronRight, 
  AlertCircle,
  Clock,
  Lock,
  Zap,
  Monitor
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---
interface SectionProps {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  id: string;
}

// --- Components ---
const Section = ({ title, icon, children, id }: SectionProps) => (
  <motion.section 
    id={id}
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="mb-12 p-6 bg-[#151619] border border-[#2A2B2F] rounded-lg shadow-xl"
  >
    <div className="flex items-center gap-3 mb-6 border-b border-[#2A2B2F] pb-4">
      <div className="p-2 bg-[#2A2B2F] rounded text-blue-400">
        {icon}
      </div>
      <h2 className="text-xl font-mono font-bold tracking-tight uppercase text-gray-100 italic">
        {title}
      </h2>
    </div>
    <div className="text-gray-400 leading-relaxed font-sans">
      {children}
    </div>
  </motion.section>
);

const IPTable = () => {
  const blocks = Array.from({ length: 37 }, (_, i) => ({
    id: `Block-${String(i + 1).padStart(2, '0')}`,
    ip: `192.168.1.${201 + i}`,
    lan: '192.168.8.10'
  }));

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left font-mono text-sm border-collapse">
        <thead>
          <tr className="bg-[#1A1B1E] text-gray-500 uppercase text-[10px] tracking-widest">
            <th className="p-3 border border-[#2A2B2F]">Device ID</th>
            <th className="p-3 border border-[#2A2B2F]">IP Address</th>
            <th className="p-3 border border-[#2A2B2F]">LAN Port Gateway</th>
            <th className="p-3 border border-[#2A2B2F]">Status</th>
          </tr>
        </thead>
        <tbody>
          <tr className="hover:bg-[#1A1B1E] transition-colors">
            <td className="p-3 border border-[#2A2B2F] text-blue-400">SPPC-01 (Main)</td>
            <td className="p-3 border border-[#2A2B2F]">192.168.7.21</td>
            <td className="p-3 border border-[#2A2B2F]">-</td>
            <td className="p-3 border border-[#2A2B2F] text-green-500">Active</td>
          </tr>
          <tr className="hover:bg-[#1A1B1E] transition-colors">
            <td className="p-3 border border-[#2A2B2F] text-blue-400">SPPC-02 (Backup)</td>
            <td className="p-3 border border-[#2A2B2F]">192.168.7.23</td>
            <td className="p-3 border border-[#2A2B2F]">-</td>
            <td className="p-3 border border-[#2A2B2F] text-yellow-500">Standby</td>
          </tr>
          <tr className="hover:bg-[#1A1B1E] transition-colors">
            <td className="p-3 border border-[#2A2B2F] text-blue-400">SPPC-03 (Backup)</td>
            <td className="p-3 border border-[#2A2B2F]">192.168.7.25</td>
            <td className="p-3 border border-[#2A2B2F]">-</td>
            <td className="p-3 border border-[#2A2B2F] text-yellow-500">Standby</td>
          </tr>
          <tr className="hover:bg-[#1A1B1E] transition-colors">
            <td className="p-3 border border-[#2A2B2F] text-purple-400">PMS (SPMS)</td>
            <td className="p-3 border border-[#2A2B2F]">192.168.7.12:31943</td>
            <td className="p-3 border border-[#2A2B2F]">-</td>
            <td className="p-3 border border-[#2A2B2F] text-green-500">Online</td>
          </tr>
          <tr className="hover:bg-[#1A1B1E] transition-colors">
            <td className="p-3 border border-[#2A2B2F] text-purple-400">PowerEcho</td>
            <td className="p-3 border border-[#2A2B2F]">192.168.7.11:31945</td>
            <td className="p-3 border border-[#2A2B2F]">-</td>
            <td className="p-3 border border-[#2A2B2F] text-green-500">Online</td>
          </tr>
          {blocks.slice(0, 5).map(block => (
            <tr key={block.id} className="hover:bg-[#1A1B1E] transition-colors">
              <td className="p-3 border border-[#2A2B2F]">SACU {block.id}</td>
              <td className="p-3 border border-[#2A2B2F]">{block.ip}</td>
              <td className="p-3 border border-[#2A2B2F]">{block.lan}</td>
              <td className="p-3 border border-[#2A2B2F] text-green-500">Online</td>
            </tr>
          ))}
          <tr className="bg-[#1A1B1E]">
            <td colSpan={4} className="p-2 text-center text-[10px] text-gray-600 italic">
              ... Showing 5 of 37 SACU Blocks ...
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

const TopologyDiagram = () => (
  <div className="relative w-full h-[700px] bg-[#0D0E11] rounded-lg border border-[#2A2B2F] overflow-hidden flex items-center justify-center p-4">
    <svg width="100%" height="100%" viewBox="0 0 900 700" className="max-w-5xl">
      <defs>
        <marker id="arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#4B5563" />
        </marker>
        <linearGradient id="emsGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>
      </defs>

      {/* --- EMS CABINET (NORTHBOUND) --- */}
      <g id="ems-cabinet">
        <rect x="50" y="20" width="450" height="150" rx="4" fill="#1F2937" fillOpacity="0.2" stroke="#3B82F6" strokeWidth="1" />
        <text x="60" y="40" fill="#3B82F6" fontSize="12" fontWeight="bold" className="font-mono uppercase">EMS Cabinet</text>
        
        {/* Plant Control Switches */}
        <rect x="70" y="50" width="160" height="30" rx="2" fill="#111827" stroke="#3B82F6" strokeWidth="1" />
        <text x="150" y="68" textAnchor="middle" fill="#9CA3AF" fontSize="9" className="font-mono">Plant Control Switch 1/2</text>
        
        {/* Servers */}
        <rect x="250" y="50" width="100" height="30" rx="2" fill="#111827" stroke="#4B5563" />
        <text x="300" y="68" textAnchor="middle" fill="#9CA3AF" fontSize="9" className="font-mono">EMS Server</text>
        
        <rect x="360" y="50" width="100" height="30" rx="2" fill="#111827" stroke="#4B5563" />
        <text x="410" y="68" textAnchor="middle" fill="#9CA3AF" fontSize="9" className="font-mono">Compute Server</text>

        {/* Uplink */}
        <line x1="275" y1="20" x2="275" y2="0" stroke="#10B981" strokeWidth="2" markerEnd="url(#arrow)" />
        <line x1="425" y1="20" x2="425" y2="0" stroke="#10B981" strokeWidth="2" markerEnd="url(#arrow)" />
        <text x="350" y="-5" textAnchor="middle" fill="#10B981" fontSize="10" className="font-mono">Uplink: SCADA / Telecontrol</text>
      </g>

      {/* --- LONGITUDINAL ENCRYPTION LAYER --- */}
      <g id="encryption-layer">
        <rect x="50" y="190" width="450" height="80" rx="4" fill="#1F2937" fillOpacity="0.4" stroke="#EF4444" strokeWidth="1" />
        <text x="60" y="210" fill="#EF4444" fontSize="10" fontWeight="bold" className="font-mono uppercase">Longitudinal Encryption Zone</text>
        
        <rect x="70" y="225" width="180" height="30" rx="2" fill="#111827" stroke="#EF4444" />
        <text x="160" y="243" textAnchor="middle" fill="#9CA3AF" fontSize="9" className="font-mono">Encryption Gateway (3rd Party)</text>
        
        <rect x="270" y="225" width="210" height="30" rx="2" fill="#111827" stroke="#EF4444" />
        <text x="375" y="243" textAnchor="middle" fill="#9CA3AF" fontSize="9" className="font-mono">Southbound Encryption Switch</text>
      </g>

      {/* --- CONTROL & DATA BUSSES --- */}
      <g id="busses">
        {/* Control Bus (Purple) */}
        <line x1="50" y1="300" x2="850" y2="300" stroke="#A855F7" strokeWidth="2" />
        <text x="860" y="305" fill="#A855F7" fontSize="10" className="font-mono">Control Network (GOOSE/TCP)</text>
        
        {/* Data/Monitoring Bus (Blue) */}
        <line x1="50" y1="330" x2="850" y2="330" stroke="#3B82F6" strokeWidth="2" />
        <text x="860" y="335" fill="#3B82F6" fontSize="10" className="font-mono">Monitoring Network (Modbus-TCP)</text>
      </g>

      {/* --- SPPC CLUSTER (6 UNITS) --- */}
      <g id="sppc-cluster">
        <rect x="600" y="20" width="250" height="150" rx="4" fill="#111827" stroke="#F59E0B" strokeWidth="1" />
        <text x="725" y="40" textAnchor="middle" fill="#F59E0B" fontSize="12" fontWeight="bold" className="font-mono uppercase">SPPC2000 Cluster</text>
        
        {/* Main Units */}
        <rect x="620" y="60" width="60" height="40" rx="2" fill="#F59E0B" fillOpacity="0.2" stroke="#F59E0B" />
        <text x="650" y="85" textAnchor="middle" fill="#F59E0B" fontSize="8" className="font-mono">MAIN (3x)</text>
        
        {/* Backup Units */}
        <rect x="700" y="60" width="60" height="40" rx="2" fill="#4B5563" fillOpacity="0.2" stroke="#9CA3AF" />
        <text x="730" y="85" textAnchor="middle" fill="#9CA3AF" fontSize="8" className="font-mono">BACKUP (3x)</text>

        {/* SPMS Units */}
        <rect x="780" y="60" width="50" height="40" rx="2" fill="#7C3AED" fillOpacity="0.2" stroke="#7C3AED" />
        <text x="805" y="85" textAnchor="middle" fill="#7C3AED" fontSize="8" className="font-mono">SPMS (3x)</text>

        {/* Connection to Control Bus */}
        <line x1="725" y1="170" x2="725" y2="300" stroke="#A855F7" strokeWidth="2" strokeDasharray="4" />
      </g>

      {/* --- SACU RING NETWORK (37 UNITS) --- */}
      <g id="sacu-ring">
        <text x="450" y="380" textAnchor="middle" fill="#10B981" fontSize="14" fontWeight="bold" className="font-mono uppercase">SACU Ring Network (37 Blocks)</text>
        
        {/* Ring Visualization */}
        <ellipse cx="450" cy="520" rx="350" ry="120" fill="none" stroke="#10B981" strokeWidth="1" strokeDasharray="8" opacity="0.3" />

        {/* SACU Blocks */}
        {[100, 275, 450, 625, 800].map((x, i) => (
          <g key={i}>
            <rect x={x - 45} y="480" width="90" height="80" rx="4" fill="#1F2937" stroke="#10B981" strokeWidth="2" />
            <text x={x} y="500" textAnchor="middle" fill="#10B981" fontSize="10" fontWeight="bold" className="font-mono">SACU-{i === 4 ? '37' : i + 1}</text>
            <text x={x} y="520" textAnchor="middle" fill="#6EE7B7" fontSize="8" className="font-mono">4 ESS | 48 PCS</text>
            <text x={x} y="535" textAnchor="middle" fill="#6EE7B7" fontSize="8" className="font-mono">1 DTS | STS</text>
            
            {/* Dual Connections to Busses */}
            <line x1={x} y1="480" x2={x} y2="330" stroke="#3B82F6" strokeWidth="1" strokeDasharray="2" />
            <line x1={x-10} y1="480" x2={x-10} y2="300" stroke="#A855F7" strokeWidth="1" strokeDasharray="2" />
          </g>
        ))}
        <text x="450" y="620" textAnchor="middle" fill="#6B7280" fontSize="10" className="font-mono italic">... 37 SACU Blocks interconnected via redundant optical fiber ring ...</text>
      </g>

      {/* CCTV Isolation */}
      <g id="cctv">
        <rect x="700" y="190" width="150" height="80" rx="4" fill="#1F2937" stroke="#EAB308" strokeWidth="1" />
        <text x="775" y="210" textAnchor="middle" fill="#EAB308" fontSize="10" fontWeight="bold" className="font-mono uppercase">CCTV Network</text>
        <circle cx="775" cy="240" r="15" fill="#111827" stroke="#EAB308" />
        <text x="775" y="244" textAnchor="middle" fill="#EAB308" fontSize="8" className="font-mono">NVR</text>
        <line x1="775" y1="270" x2="775" y2="330" stroke="#EAB308" strokeWidth="1" strokeDasharray="4" />
      </g>
    </svg>
  </div>
);

export default function App() {
  const [activeNav, setActiveNav] = useState('intro');

  const navItems = [
    { id: 'intro', label: 'Introduction', icon: <Activity size={16} /> },
    { id: 'arch', label: 'Architecture', icon: <Layers size={16} /> },
    { id: 'topo', label: 'Topology', icon: <Network size={16} /> },
    { id: 'redundancy', label: 'Redundancy', icon: <Zap size={16} /> },
    { id: 'ip', label: 'IP & VLAN', icon: <Database size={16} /> },
    { id: 'protocols', label: 'Protocols', icon: <Cpu size={16} /> },
    { id: 'security', label: 'Cybersecurity', icon: <ShieldCheck size={16} /> },
    { id: 'dataflow', label: 'Data Flow', icon: <Zap size={16} /> },
    { id: 'auxiliary', label: 'Auxiliary', icon: <Video size={16} /> },
    { id: 'scalability', label: 'Scalability', icon: <Layers size={16} /> },
    { id: 'diagram-desc', label: 'Diagram', icon: <Monitor size={16} /> },
    { id: 'conclusion', label: 'Conclusion', icon: <ShieldCheck size={16} /> },
  ];

  return (
    <div className="min-h-screen bg-[#0A0B0D] text-gray-300 font-sans selection:bg-blue-500/30">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#0A0B0D]/80 backdrop-blur-md border-b border-[#2A2B2F] px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-blue-600 rounded flex items-center justify-center shadow-[0_0_15px_rgba(37,99,235,0.4)]">
            <Network className="text-white" />
          </div>
          <div>
            <h1 className="text-lg font-mono font-bold text-white tracking-tight uppercase italic">
              BESS IP Network Topology Architect
            </h1>
            <p className="text-[10px] text-gray-500 font-mono tracking-widest uppercase">
              Utility-Scale Power Systems Design v2.8.0
            </p>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex flex-col items-end">
            <span className="text-[10px] text-gray-500 font-mono uppercase">System Status</span>
            <span className="text-xs text-green-500 font-mono flex items-center gap-1">
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
              OPERATIONAL
            </span>
          </div>
          <button className="p-2 hover:bg-[#1A1B1E] rounded transition-colors text-gray-500">
            <Settings size={20} />
          </button>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar Nav */}
        <nav className="w-64 h-[calc(100vh-73px)] sticky top-[73px] border-r border-[#2A2B2F] bg-[#0D0E11] p-4 hidden lg:block">
          <div className="space-y-1">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setActiveNav(item.id)}
                className={`flex items-center gap-3 px-4 py-3 rounded-md transition-all group ${
                  activeNav === item.id 
                    ? 'bg-blue-600/10 text-blue-400 border border-blue-600/20' 
                    : 'text-gray-500 hover:text-gray-300 hover:bg-[#1A1B1E]'
                }`}
              >
                {item.icon}
                <span className="text-sm font-mono font-medium">{item.label}</span>
                {activeNav === item.id && (
                  <motion.div layoutId="active-nav" className="ml-auto">
                    <ChevronRight size={14} />
                  </motion.div>
                )}
              </a>
            ))}
          </div>
          
          <div className="mt-12 p-4 bg-[#151619] border border-[#2A2B2F] rounded-lg">
            <h4 className="text-[10px] font-mono font-bold text-gray-500 uppercase mb-2 tracking-widest">
              Design Context
            </h4>
            <div className="space-y-2">
              <div className="flex justify-between text-[10px] font-mono">
                <span className="text-gray-600">SACU Units:</span>
                <span className="text-blue-400">37</span>
              </div>
              <div className="flex justify-between text-[10px] font-mono">
                <span className="text-gray-600">SPPC Cluster:</span>
                <span className="text-blue-400">6 (3+3)</span>
              </div>
              <div className="flex justify-between text-[10px] font-mono">
                <span className="text-gray-600">Total PCS:</span>
                <span className="text-blue-400">1,776</span>
              </div>
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <main className="flex-1 p-8 max-w-5xl mx-auto">
          
          {/* [Introduction] */}
          <Section id="intro" title="Introduction" icon={<Activity size={20} />}>
            <p className="mb-4">
              This technical design document outlines a utility-grade IP network topology for a large-scale Battery Energy Storage System (BESS). The primary objective is to ensure <span className="text-blue-400 font-bold">deterministic communication</span>, <span className="text-blue-400 font-bold">high availability</span>, and <span className="text-blue-400 font-bold">cybersecurity resilience</span>.
            </p>
            <p>
              The design adheres to industrial standards for power system automation, integrating control, monitoring, and security subsystems into a unified, hierarchical architecture capable of handling high-density data flows from 37 SACU blocks and 1,776 PCS units.
            </p>
          </Section>

          {/* [System Architecture Overview] */}
          <Section id="arch" title="System Architecture Overview" icon={<Layers size={20} />}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-[#1A1B1E] rounded border border-[#2A2B2F]">
                <h3 className="text-blue-400 font-mono text-sm font-bold mb-2 flex items-center gap-2">
                  <Cpu size={14} /> Control & Data Acquisition
                </h3>
                <ul className="text-xs space-y-2 list-disc list-inside">
                  <li><span className="text-gray-200">SACU (37 Units):</span> Each connects to 4 ESS, 48 PCS, and 1 DTS. Integrated STS (SmartLogger).</li>
                  <li><span className="text-gray-200">SPPC2000 (6 Units):</span> 3 Main and 3 Backup controllers for plant-level logic redundancy.</li>
                  <li><span className="text-gray-200">Longitudinal Encryption:</span> Southbound encryption gateways for secure field communication.</li>
                </ul>
              </div>
              <div className="p-4 bg-[#1A1B1E] rounded border border-[#2A2B2F]">
                <h3 className="text-purple-400 font-mono text-sm font-bold mb-2 flex items-center gap-2">
                  <Monitor size={14} /> Monitoring & Security
                </h3>
                <ul className="text-xs space-y-2 list-disc list-inside">
                  <li><span className="text-gray-200">SPMS (3 Units):</span> Station Power Management Systems for monitoring and analytics.</li>
                  <li><span className="text-gray-200">EMS Cabinet:</span> Centralized hosting for EMS and Compute servers with redundant control switches.</li>
                  <li><span className="text-gray-200">CCTV:</span> Isolated security monitoring network with dedicated NVR.</li>
                </ul>
              </div>
            </div>
          </Section>

          {/* [Network Topology Design] */}
          <Section id="topo" title="Network Topology Design" icon={<Network size={20} />}>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-1 bg-blue-600 h-24 mt-1"></div>
                <div>
                  <h4 className="text-white font-bold mb-1">Dual-Network Architecture</h4>
                  <p className="text-sm">Following Figure 2-9, the plant utilizes a dual-network scenario: a dedicated <span className="text-purple-400 font-bold">Control Network</span> for time-critical GOOSE/TCP traffic and a <span className="text-blue-400 font-bold">Monitoring Network</span> for Modbus-TCP telemetry.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-1 bg-red-500 h-24 mt-1"></div>
                <div>
                  <h4 className="text-white font-bold mb-1">Longitudinal Encryption</h4>
                  <p className="text-sm">A security layer between the EMS Cabinet and the field network. Southbound encryption switches and gateways ensure that all control and data traffic to the 37 SACU blocks is encrypted and authenticated.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-1 bg-green-500 h-24 mt-1"></div>
                <div>
                  <h4 className="text-white font-bold mb-1">SACU Field Ring</h4>
                  <p className="text-sm">37 SACU blocks are interconnected via a redundant optical fiber ring. Each SACU manages 4 ESS, 48 PCS, and 1 DTS, aggregating data via an integrated SmartLogger (STS).</p>
                </div>
              </div>
              
              <TopologyDiagram />
            </div>
          </Section>

          {/* [Redundancy & Reliability] */}
          <Section id="redundancy" title="Redundancy & Reliability" icon={<Zap size={20} />}>
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-3 bg-blue-900/10 border border-blue-900/30 rounded">
                <AlertCircle className="text-blue-400" />
                <p className="text-sm italic">"Zero Single Point of Failure" architecture implemented across all critical paths.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-white font-bold mb-2 text-sm uppercase tracking-wider">Fiber Ring Redundancy</h4>
                  <p className="text-xs">The 37 SACU units are divided into multiple fiber rings (e.g., 3 rings of ~12 units). This limits the impact of a double-link failure and optimizes bandwidth utilization.</p>
                </div>
                <div>
                  <h4 className="text-white font-bold mb-2 text-sm uppercase tracking-wider">Dual SPPC Failover</h4>
                  <p className="text-xs">3 Main SPPCs operate in active-active load sharing, while 3 Backup units monitor heartbeat signals. Failover is triggered automatically via a dedicated control network if a Main unit stops responding.</p>
                </div>
              </div>
            </div>
          </Section>

          {/* [IP Addressing & VLAN Plan] */}
          <Section id="ip" title="IP Addressing & VLAN Plan" icon={<Database size={20} />}>
            <div className="space-y-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                {[
                  { vlan: '10', name: 'Control', color: 'bg-blue-500' },
                  { vlan: '20', name: 'Monitoring', color: 'bg-purple-500' },
                  { vlan: '30', name: 'CCTV', color: 'bg-yellow-500' },
                  { vlan: '40', name: 'Management', color: 'bg-gray-500' },
                ].map(v => (
                  <div key={v.vlan} className="p-2 bg-[#1A1B1E] border border-[#2A2B2F] rounded flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${v.color}`}></div>
                    <span className="text-[10px] font-mono">VLAN {v.vlan}: {v.name}</span>
                  </div>
                ))}
              </div>
              <IPTable />
            </div>
          </Section>

          {/* [Communication Protocols] */}
          <Section id="protocols" title="Communication Protocols" icon={<Cpu size={20} />}>
            <div className="overflow-x-auto">
              <table className="w-full text-xs font-mono border-collapse">
                <thead>
                  <tr className="text-gray-500 border-b border-[#2A2B2F]">
                    <th className="p-2 text-left">Protocol</th>
                    <th className="p-2 text-left">Application Layer</th>
                    <th className="p-2 text-left">Usage</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-[#2A2B2F]/50">
                    <td className="p-2 text-blue-400">Modbus TCP</td>
                    <td className="p-2">Southbound Monitoring</td>
                    <td className="p-2">PCS/ESS data polling and telemetry to SPMS</td>
                  </tr>
                  <tr className="border-b border-[#2A2B2F]/50">
                    <td className="p-2 text-purple-400">GOOSE + Modbus TCP</td>
                    <td className="p-2">Southbound Control</td>
                    <td className="p-2">High-speed setpoint control from SPPC to SACU</td>
                  </tr>
                  <tr className="border-b border-[#2A2B2F]/50">
                    <td className="p-2 text-green-400">IEC 104 + Modbus TCP</td>
                    <td className="p-2">Northbound Monitoring</td>
                    <td className="p-2">Uplink to SCADA and Telecontrol devices</td>
                  </tr>
                  <tr className="border-b border-[#2A2B2F]/50">
                    <td className="p-2 text-blue-400">SNMP v3</td>
                    <td className="p-2">Management</td>
                    <td className="p-2">Network equipment health monitoring</td>
                  </tr>
                  <tr className="border-b border-[#2A2B2F]/50">
                    <td className="p-2 text-blue-400">PTP (IEEE 1588)</td>
                    <td className="p-2">Synchronization</td>
                    <td className="p-2">Microsecond-level precision across the ring network</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </Section>

          {/* [Cybersecurity Architecture] */}
          <Section id="security" title="Cybersecurity Architecture" icon={<ShieldCheck size={20} />}>
            <div className="space-y-4">
              <div className="p-4 bg-red-900/10 border border-red-900/30 rounded flex items-start gap-4">
                <Lock className="text-red-500 mt-1" size={20} />
                <div>
                  <h4 className="text-red-500 font-bold text-sm uppercase">Defense-in-Depth Strategy</h4>
                  <p className="text-xs text-gray-400">The network is segmented into security zones (Control, DMZ, Enterprise) separated by Next-Generation Firewalls (NGFW) with deep packet inspection for industrial protocols.</p>
                </div>
              </div>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <li className="flex items-center gap-2"><div className="w-1 h-1 bg-red-500 rounded-full"></div> Port security enabled on all access switches</li>
                <li className="flex items-center gap-2"><div className="w-1 h-1 bg-red-500 rounded-full"></div> VPN access required for remote maintenance</li>
                <li className="flex items-center gap-2"><div className="w-1 h-1 bg-red-500 rounded-full"></div> Syslog integration for security event auditing</li>
                <li className="flex items-center gap-2"><div className="w-1 h-1 bg-red-500 rounded-full"></div> Disabled unused physical ports and services</li>
              </ul>
            </div>
          </Section>

          {/* [Data Flow & Control Logic] */}
          <Section id="dataflow" title="Data Flow & Control Logic" icon={<Zap size={20} />}>
            <div className="space-y-4">
              <p className="text-sm">
                Control logic follows a strict hierarchy: <span className="text-white font-bold">SCADA → SPPC → SACU → PCS</span>. 
              </p>
              <div className="p-4 bg-[#1A1B1E] rounded border border-[#2A2B2F]">
                <h4 className="text-blue-400 font-mono text-sm font-bold mb-2 uppercase">Command Propagation</h4>
                <p className="text-xs">
                  Plant-level setpoints (Active/Reactive Power) are received by the SPPC cluster via IEC 104. The SPPC calculates individual block setpoints and broadcasts them to 37 SACUs via IEC 61850 GOOSE for sub-10ms response. SACUs then distribute commands to 48 PCS units via Modbus TCP.
                </p>
              </div>
              <div className="p-4 bg-[#1A1B1E] rounded border border-[#2A2B2F]">
                <h4 className="text-purple-400 font-mono text-sm font-bold mb-2 uppercase">Monitoring Telemetry</h4>
                <p className="text-xs">
                  Telemetry data (Voltage, Current, SOC, SOH) is polled by SACUs from PCS/ESS every 100ms. This data is aggregated and pushed to SPMS and STS via Modbus TCP for real-time visualization and historical storage.
                </p>
              </div>
            </div>
          </Section>

          {/* [CCTV & Auxiliary Systems Integration] */}
          <Section id="auxiliary" title="CCTV & Auxiliary Systems Integration" icon={<Video size={20} />}>
            <div className="space-y-4">
              <p className="text-sm">
                Non-critical auxiliary systems are logically and physically isolated to prevent interference with control traffic.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-3 bg-[#1A1B1E] border border-[#2A2B2F] rounded">
                  <h5 className="text-white font-bold text-xs mb-1">CCTV Isolation</h5>
                  <p className="text-[10px] text-gray-500">Dedicated VLAN 30 with strict ACLs. Video traffic is routed directly to the NVR and is forbidden from entering the Control Subnet.</p>
                </div>
                <div className="p-3 bg-[#1A1B1E] border border-[#2A2B2F] rounded">
                  <h5 className="text-white font-bold text-xs mb-1">DTS Monitoring</h5>
                  <p className="text-[10px] text-gray-500">Distributed Temperature Sensing data is integrated into the Monitoring VLAN 20, providing thermal overlays for the SPMS dashboard.</p>
                </div>
              </div>
            </div>
          </Section>

          {/* [Scalability & Future Expansion] */}
          <Section id="scalability" title="Scalability & Future Expansion" icon={<Layers size={20} />}>
            <div className="space-y-4">
              <p className="text-sm">
                The modular design of the distribution layer allows for seamless expansion.
              </p>
              <ul className="space-y-2 text-xs">
                <li className="flex gap-2"><ChevronRight size={12} className="text-blue-400 shrink-0" /> <span className="text-gray-200">Modular Rings:</span> New SACU blocks can be added by creating additional fiber rings without reconfiguring the core.</li>
                <li className="flex gap-2"><ChevronRight size={12} className="text-blue-400 shrink-0" /> <span className="text-gray-200">L3 Routing:</span> The use of OSPF/BGP at the core layer ensures that new subnets are automatically propagated across the plant network.</li>
                <li className="flex gap-2"><ChevronRight size={12} className="text-blue-400 shrink-0" /> <span className="text-gray-200">Spare Capacity:</span> Core switches are specified with 40% spare port capacity for future auxiliary integrations (e.g., EV charging, microgrid controllers).</li>
              </ul>
            </div>
          </Section>

          {/* [Diagram Description] */}
          <Section id="diagram-desc" title="Diagram Description" icon={<Monitor size={20} />}>
            <div className="text-xs space-y-2">
              <p>The visual topology illustrates a <span className="text-white font-bold">Hierarchical Star-Ring-Bus</span> hybrid architecture:</p>
              <ul className="list-disc list-inside space-y-1 text-gray-500">
                <li><span className="text-blue-400">EMS Cabinet:</span> Redundant control switches serving EMS and Compute servers.</li>
                <li><span className="text-red-400">Longitudinal Encryption:</span> Secure gateway layer protecting southbound traffic.</li>
                <li><span className="text-purple-400">Control Network:</span> Dedicated path for GOOSE/TCP control signaling.</li>
                <li><span className="text-blue-400">Monitoring Network:</span> Parallel path for Modbus-TCP telemetry and SPMS data.</li>
                <li><span className="text-green-400">SACU Ring:</span> 37 blocks interconnected via optical fiber, managing 1,776 PCS units.</li>
              </ul>
            </div>
          </Section>

          {/* [Conclusion] */}
          <Section id="conclusion" title="Conclusion" icon={<ShieldCheck size={20} />}>
            <div className="space-y-4">
              <p className="text-sm">
                The proposed IP network topology for the BESS power plant provides a robust, utility-grade foundation for mission-critical operations. By leveraging a hierarchical architecture with multi-layer redundancy and strict VLAN segmentation, the design ensures that control signals remain deterministic and low-latency, even under high network load.
              </p>
              <p className="text-sm">
                The integration of cybersecurity best practices, including defense-in-depth and strict access controls, protects the plant from external threats while maintaining high availability for local monitoring and SCADA integration. This design not only meets current operational requirements for the 37 SACU blocks but also provides a scalable framework for future expansion and technological evolution in the energy storage sector.
              </p>
            </div>
          </Section>

          {/* Footer / Conclusion */}
          <footer className="mt-20 pt-8 border-t border-[#2A2B2F] text-center">
            <p className="text-xs text-gray-600 font-mono uppercase tracking-widest mb-4">
              End of Technical Design Document
            </p>
            <div className="flex justify-center gap-4">
              <div className="px-4 py-2 bg-[#151619] border border-[#2A2B2F] rounded text-[10px] font-mono">
                CONFIDENTIAL
              </div>
              <div className="px-4 py-2 bg-[#151619] border border-[#2A2B2F] rounded text-[10px] font-mono">
                UTILITY GRADE
              </div>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}
