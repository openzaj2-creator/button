"use client";

import React, { useState } from 'react';
import { Shield, Sword, Zap, Star, User, ChevronRight, Snowflake } from 'lucide-react';

export default function CharacterDatabase() {
  const [selectedChar, setSelectedChar] = useState<string | null>(null);

  // รวมข้อมูลตัวละครทั้งหมด
  const characters: Record<string, any> = {
    freya: {
      name: "เฟรยา",
      rank: "ตำนาน",
      group: "ผู้พิทักษ์สวรรค์",
      type: "สายเวท",
      image: "/image_7838a0.jpg",
      color: "from-yellow-400 to-orange-500",
      skills: [
        {
          name: "โจมตีพื้นฐาน",
          target: "ศัตรูเดี่ยว",
          desc: "สร้างความเสียหายเท่ากับ 100% ของพลังโจมตีเวท 1 ครั้ง",
          upgrade: "ความเสียหาย 120%, เพิ่มสถานะเลือดไหล (50%) 2 เทิร์น",
          icon: <Sword className="w-6 h-6 text-orange-400" />
        },
        {
          name: "พายุสีทองอันสูงส่ง",
          target: "ศัตรูทั้งหมด",
          desc: "ขจัดบัฟ 2 ผล, ลดพลังป้องกัน 11%, สร้างความเสียหาย 57% ของพลังโจมตีเวท 2 ครั้ง",
          upgrade: "ความเสียหาย 67%, เพิ่มสถานะเลือดไหล (75%) 2 เทิร์น, หากกำจัดศัตรูได้จะทำงานต่อเนื่อง 100%",
          icon: <Zap className="w-6 h-6 text-yellow-400" />
        },
        {
          name: "พิรุณศาสตราสีทอง",
          target: "ศัตรูทั้งหมด",
          desc: "ใช้ [ศักดิ์สิทธิ์] 4 ผล เปลี่ยน HP เป้าหมายเป็น 52%, สร้างความเสียหายไม่สนป้องกัน 40%",
          upgrade: "เปลี่ยน HP เป็น 39%, เพิ่มความเสียหายเป็น 80%",
          icon: <Star className="w-6 h-6 text-yellow-200" />
        }
      ],
      passive: {
        name: "โฉมงามผู้กุมอำนาจ",
        effects: [
          "พร: รับความเสียหายต่อครั้งไม่เกิน 40% ของ HP สูงสุด",
          "ไร้ผลการโจมตี 3 ครั้งแรก",
          "หาก HP < 50% รับโล่ป้องกัน 160% ของพลังโจมตีเวท",
          "เพิ่มผลเข้าเป้า 31% (เมื่อมีอัศวินสายเวท 3 คนขึ้นไป)"
        ]
      }
    },
    wukong: {
      name: "ซุนหงอคง",
      rank: "ตำนาน",
      group: "สี่จักรพรรดิ",
      type: "สายสมดุล",
      image: "/wukong_image.jpg", // ใส่ชื่อไฟล์รูปภาพใน public
      color: "from-red-600 to-orange-600",
      skills: [
        {
          name: "โจมตีพื้นฐาน",
          target: "ศัตรูเดี่ยว",
          desc: "สร้างความเสียหาย 100% ของพลังโจมตีเวท, เป็นหิน (30%) 1 เทิร์น",
          upgrade: "ปริมาณความเสียหายเพิ่มขึ้นเป็น 130%",
          icon: <Sword className="w-6 h-6 text-red-400" />
        },
        {
          name: "กระบองยักษ์พิฆาต",
          target: "ศัตรู 3 คน",
          desc: "สร้างความเสียหาย 53% ของพลังโจมตีเวท 3 ครั้ง",
          upgrade: "ปริมาณความเสียหายเพิ่มขึ้นเป็น 62%",
          icon: <Zap className="w-6 h-6 text-orange-400" />
        },
        {
          name: "ร่ายรำสมใจนึก",
          target: "ศัตรู 3 คน",
          desc: "สร้างความเสียหาย 43% 3 ครั้ง, เป็นหิน (40%) 2 เทิร์น, ลดทอนเสียหาย 11% (พันธมิตร), เรียกตัวตนร่างแยก 5 เทิร์น",
          upgrade: "ลดทอนเพิ่มขึ้นเป็น 15%",
          icon: <Star className="w-6 h-6 text-yellow-500" />
        }
      ],
      passive: {
        name: "คาถาแยกกร่าง",
        effects: [
          "อำนาจ: รอดชีวิต 1 ครั้งด้วย HP 1 เมื่อได้รับความเสียหายถึงตาย",
          "รับโล่ป้องกัน 135% ของพลังโจมตีเวท 3 เทิร์น",
          "ลดคูลดาวน์สกิล 10 วินาที เมื่อถูกโจมตีเข้าเป้า",
          "เพิ่มพลังป้องกันตามพลังโจมตีเวท (สูงสุด 1,125)",
          "ฟื้นฟู HP พันธมิตร 35% ของพลังโจมตีเวทเมื่อสกิลทำงาน"
        ]
      }
    },
    gelidus: {
      name: "เกลลิดัส",
      rank: "ตำนาน",
      group: "(อดีต) เซเว่นไนท์",
      type: "สายสมดุล",
      image: "/gelidus_image.jpg", // ใส่ชื่อไฟล์รูปภาพใน public
      color: "from-blue-500 to-indigo-700",
      skills: [
        {
          name: "โจมตีพื้นฐาน",
          target: "ศัตรูเดี่ยว",
          desc: "สร้างความเสียหาย 50% ของโจมตีกายภาพ และ 60% ของพลังป้องกัน, จุดเยือกแข็ง (45%)",
          upgrade: "ความเสียหาย 60% กายภาพ / 70% พลังป้องกัน, จุดเยือกแข็ง 50%",
          icon: <Sword className="w-6 h-6 text-blue-300" />
        },
        {
          name: "ความทรงจำของราชัน",
          target: "ศัตรูทั้งหมด",
          desc: "สร้างความเสียหายทะลุทะลวง 65% กายภาพ และ 70% พลังป้องกัน, จุดเยือกแข็ง (60%)",
          upgrade: "ความเสียหาย 75% กายภาพ / 85% พลังป้องกัน, จุดเยือกแข็ง 70%",
          icon: <Snowflake className="w-6 h-6 text-blue-400" />
        },
        {
          name: "ราชันแห่งท้องนภา",
          target: "ศัตรูทั้งหมด",
          desc: "สร้างความเสียหายไม่สนป้องกัน 30% กายภาพ และ 33% พลังป้องกัน 2 ครั้ง, จุดเยือกแข็ง (60%)",
          upgrade: "เพิ่มอัตราล็อกตามสัดส่วนพลังป้องกันสูงสุด 33%",
          icon: <Zap className="w-6 h-6 text-cyan-400" />
        }
      ],
      passive: {
        name: "การคุ้มครองแห่งราชินีน้ำแข็ง",
        effects: [
          "ฟื้นฟู HP 165% ของพลังป้องกันผู้ร้าย เมื่อเริ่มต่อสู้ (หาก HP < 50%)",
          "ลดทอนความเสียหายที่ได้รับ 16%",
          "เพิ่มอัตราล็อกตามสัดส่วนพลังป้องกัน (สูงสุด 27%)",
          "ลดอัตราปรับใช้ผลศัตรูทั้งหมด 20%",
          "สร้างความเสียหาย 60% กายภาพ / 65% พลังป้องกัน 1 ครั้ง (ศัตรู 3 คน)"
        ]
      }
    }
  };

  const currentChar = selectedChar ? characters[selectedChar] : null;

  return (
    <div className="min-h-screen bg-slate-950 text-white p-4 md:p-8 flex flex-col items-center">
      <h1 className="text-4xl font-black mb-8 tracking-tighter bg-gradient-to-r from-slate-100 to-slate-500 bg-clip-text text-transparent italic">
        CHARACTER DATABASE
      </h1>

      {/* แถบเลือกตัวละคร */}
      <div className="flex flex-wrap justify-center gap-4 mb-10">
        {Object.keys(characters).map((key) => (
          <button
            key={key}
            onClick={() => setSelectedChar(selectedChar === key ? null : key)}
            className={`flex items-center gap-3 px-6 py-3 rounded-2xl font-bold transition-all border-2 ${selectedChar === key
                ? `bg-slate-800 border-white scale-105 shadow-[0_0_20px_rgba(255,255,255,0.2)]`
                : 'bg-slate-900 border-slate-800 hover:border-slate-600 opacity-70'
              }`}
          >
            <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${characters[key].color}`} />
            {characters[key].name}
          </button>
        ))}
      </div>

      {currentChar && (
        <div className="max-w-4xl w-full animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="bg-slate-900 rounded-[2.5rem] overflow-hidden border border-white/5 shadow-2xl relative">

            <div className={`absolute top-0 left-0 w-full h-64 bg-gradient-to-b ${currentChar.color} opacity-20 blur-3xl -z-10`} />

            {/* Header */}
            <div className="p-8 flex flex-col md:flex-row gap-8 items-center border-b border-white/5">
              <div className="w-56 h-56 bg-slate-800 rounded-[2rem] border-2 border-white/10 overflow-hidden relative shadow-inner">
                <img
                  src={currentChar.image}
                  alt={currentChar.name}
                  className="w-full h-full object-cover object-top hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="text-center md:text-left flex-1">
                <div className="flex items-center gap-3 justify-center md:justify-start mb-3">
                  <span className="bg-white text-slate-950 text-[11px] px-3 py-1 rounded-full font-black uppercase tracking-widest">{currentChar.rank}</span>
                  <span className="text-slate-400 font-bold tracking-tight">{currentChar.group}</span>
                </div>
                <h2 className={`text-6xl font-black italic tracking-tighter bg-gradient-to-r ${currentChar.color} bg-clip-text text-transparent`}>
                  {currentChar.name}
                </h2>
                <div className="mt-4 flex items-center gap-2 px-4 py-1.5 bg-white/5 rounded-full border border-white/5 w-fit mx-auto md:mx-0">
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" />
                  <span className="text-sm font-medium text-slate-300">{currentChar.type}</span>
                </div>
              </div>
            </div>

            {/* Skills Content */}
            <div className="p-8 grid md:grid-cols-2 gap-8">
              <div className="space-y-5">
                <h3 className="text-xs uppercase font-black tracking-[0.2em] text-slate-500 flex items-center gap-2">
                  <Sword size={14} /> Active Abilities
                </h3>
                {currentChar.skills.map((skill: any, index: number) => (
                  <div key={index} className="group bg-white/[0.02] hover:bg-white/[0.04] p-5 rounded-3xl border border-white/5 transition-all">
                    <div className="flex items-center gap-4 mb-3">
                      <div className="p-3 bg-slate-800 rounded-2xl group-hover:scale-110 transition-transform">{skill.icon}</div>
                      <div>
                        <h4 className="font-bold text-lg">{skill.name}</h4>
                        <span className="text-[10px] text-slate-500 font-black uppercase tracking-widest">{skill.target}</span>
                      </div>
                    </div>
                    <p className="text-sm text-slate-400 leading-relaxed mb-3 italic">{skill.desc}</p>
                    <div className="text-[11px] text-blue-400 bg-blue-500/5 p-3 rounded-2xl border border-blue-500/10">
                      <strong className="text-white/50">UPGRADE:</strong> {skill.upgrade}
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-5">
                <h3 className="text-xs uppercase font-black tracking-[0.2em] text-slate-500 flex items-center gap-2">
                  <Shield size={14} /> Passive Trait
                </h3>
                <div className="bg-gradient-to-br from-white/[0.03] to-transparent p-6 rounded-[2rem] border border-white/5 shadow-xl">
                  <h4 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                    <span className="w-1.5 h-6 bg-yellow-500 rounded-full" />
                    {currentChar.passive.name}
                  </h4>
                  <ul className="space-y-4">
                    {currentChar.passive.effects.map((effect: string, idx: number) => (
                      <li key={idx} className="flex gap-3 text-sm text-slate-400 items-start leading-relaxed italic">
                        <ChevronRight size={16} className="text-yellow-500 shrink-0 mt-0.5" />
                        {effect}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}