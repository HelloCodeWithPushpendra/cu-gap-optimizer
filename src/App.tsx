import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Clock, 
  BookOpen, 
  MapPin, 
  Coffee, 
  Plus, 
  Trash2, 
  Edit2,
  ChevronRight, 
  Sparkles,
  Calendar,
  Users,
  Info,
  LayoutDashboard,
  CheckCircle,
  Upload,
  Search,
  Heart
} from 'lucide-react';
import { ClassSession, Gap, ActivitySuggestion, UserRole } from './types';
import { CU_LOCATIONS, ACTIVITY_SUGGESTIONS } from './data/campusData';

const timeToMinutes = (time: string) => {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
};

const minutesToTime = (minutes: number) => {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`;
};

export default function App() {
  const [studentSchedule, setStudentSchedule] = useState<ClassSession[]>([
    { id: '1', subject: 'Data Structures', startTime: '09:00', endTime: '10:30', location: 'B1-201' },
    { id: '2', subject: 'Operating Systems', startTime: '13:00', endTime: '14:30', location: 'C3-105' },
    { id: '3', subject: 'Web Development', startTime: '15:00', endTime: '16:30', location: 'E2-402' },
  ]);

  const [facultySchedule, setFacultySchedule] = useState<ClassSession[]>([
    { id: 'f1', subject: 'Advanced AI', startTime: '10:30', endTime: '12:00', location: 'E2-501', type: 'lecture', batch: 'BE-CSE-2021-B' },
    { id: 'f2', subject: 'Department Meeting', startTime: '14:00', endTime: '15:00', location: 'A1-Boardroom', type: 'meeting' },
    { id: 'f3', subject: 'OS Lab', startTime: '15:30', endTime: '17:30', location: 'C3-Lab1', type: 'lab', batch: 'BE-CSE-2022-C', group: 'G2' },
  ]);

  const [role, setRole] = useState<UserRole>('student');
  const schedule = role === 'student' ? studentSchedule : facultySchedule;
  const setSchedule = role === 'student' ? setStudentSchedule : setFacultySchedule;

  const [newClass, setNewClass] = useState<Partial<ClassSession>>({ 
    subject: '', 
    startTime: '', 
    endTime: '', 
    location: '',
    type: 'lecture',
    batch: '',
    group: ''
  });

  const [showAddModal, setShowAddModal] = useState(false);
  const [editingClass, setEditingClass] = useState<ClassSession | null>(null);
  const [userSuggestion, setUserSuggestion] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'manage'>('dashboard');

  const sortedSchedule = useMemo(() => {
    return [...schedule].sort((a, b) => timeToMinutes(a.startTime) - timeToMinutes(b.startTime));
  }, [schedule]);

  const gaps = useMemo(() => {
    const detectedGaps: Gap[] = [];
    for (let i = 0; i < sortedSchedule.length - 1; i++) {
      const currentEnd = timeToMinutes(sortedSchedule[i].endTime);
      const nextStart = timeToMinutes(sortedSchedule[i + 1].startTime);
      
      if (nextStart > currentEnd) {
        detectedGaps.push({
          startTime: sortedSchedule[i].endTime,
          endTime: sortedSchedule[i + 1].startTime,
          durationMinutes: nextStart - currentEnd,
        });
      }
    }
    return detectedGaps;
  }, [sortedSchedule]);

  const addClass = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newClass.subject || !newClass.startTime || !newClass.endTime) return;
    
    if (editingClass) {
      setSchedule(schedule.map(c => c.id === editingClass.id ? { ...newClass, id: editingClass.id } as ClassSession : c));
      setEditingClass(null);
    } else {
      setSchedule([...schedule, { ...newClass, id: Date.now().toString() } as ClassSession]);
    }
    
    setNewClass({ subject: '', startTime: '', endTime: '', location: '', type: 'lecture', batch: '', group: '' });
    setShowAddModal(false);
  };

  const startEdit = (session: ClassSession) => {
    setEditingClass(session);
    setNewClass(session);
    setShowAddModal(true);
  };

  const removeClass = (id: string) => {
    setSchedule(schedule.filter(c => c.id !== id));
  };

  const getSuggestionsForGap = (duration: number, startTime?: string) => {
    let filtered = ACTIVITY_SUGGESTIONS.filter(s => s.minDuration <= duration && (!s.role || s.role === role));
    
    if (startTime && role === 'faculty') {
      const hour = parseInt(startTime.split(':')[0]);
      // Morning: Prioritize Research and Prep
      if (hour < 12) {
        return filtered.sort((a, b) => {
          if (a.category === 'research' || a.category === 'prep') return -1;
          return 1;
        });
      }
      // Afternoon: Prioritize Grading and Mentorship
      if (hour >= 12 && hour < 16) {
        return filtered.sort((a, b) => {
          if (a.category === 'grading' || a.category === 'mentorship') return -1;
          return 1;
        });
      }
    }
    
    return filtered;
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#1A1A1A] font-sans selection:bg-emerald-100">
      {/* Header */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-30">
        <div className="max-w-5xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-200">
              <Clock className="text-white w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight">CU {role === 'faculty' ? 'Faculty' : 'Gap'} Optimizer</h1>
              <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">Chandigarh University</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex bg-gray-100 p-1 rounded-xl">
              <button 
                onClick={() => setRole('student')}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${role === 'student' ? 'bg-white shadow-sm text-emerald-600' : 'text-gray-400'}`}
              >
                Student
              </button>
              <button 
                onClick={() => setRole('faculty')}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${role === 'faculty' ? 'bg-white shadow-sm text-emerald-600' : 'text-gray-400'}`}
              >
                Faculty
              </button>
            </div>

            <button 
              onClick={() => setShowAddModal(true)}
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-xl flex items-center gap-2 transition-all active:scale-95 shadow-md shadow-emerald-100"
            >
              <Plus size={18} />
              <span className="font-semibold text-sm">Add {role === 'faculty' ? 'Lecture' : 'Class'}</span>
            </button>
          </div>
        </div>
      </header>

      {role === 'faculty' && (
        <div className="max-w-5xl mx-auto px-6 mt-6">
          <div className="flex border-b border-gray-100">
            <button 
              onClick={() => setActiveTab('dashboard')}
              className={`px-6 py-3 text-sm font-bold transition-all border-b-2 ${activeTab === 'dashboard' ? 'border-emerald-600 text-emerald-600' : 'border-transparent text-gray-400 hover:text-gray-600'}`}
            >
              Insights & Timeline
            </button>
            <button 
              onClick={() => setActiveTab('manage')}
              className={`px-6 py-3 text-sm font-bold transition-all border-b-2 ${activeTab === 'manage' ? 'border-emerald-600 text-emerald-600' : 'border-transparent text-gray-400 hover:text-gray-600'}`}
            >
              Manage Schedule
            </button>
          </div>
        </div>
      )}

      <main className="max-w-5xl mx-auto px-6 py-10">
        {activeTab === 'dashboard' || role === 'student' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left Column: Schedule */}
            <div className="lg:col-span-7 space-y-8">
              <section>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold flex items-center gap-2">
                    <Calendar className="text-emerald-600" size={24} />
                    {role === 'faculty' ? 'Teaching' : "Today's"} Timeline
                  </h2>
                  <span className="text-sm font-medium text-gray-400 bg-gray-100 px-3 py-1 rounded-full">
                    {sortedSchedule.length} {role === 'faculty' ? 'Sessions' : 'Classes'}
                  </span>
                </div>

                {role === 'faculty' && (
                  <div className="grid grid-cols-3 gap-4 mb-8">
                    <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
                      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-1">Lectures</span>
                      <span className="text-xl font-bold text-blue-600">{sortedSchedule.filter(s => s.type === 'lecture').length}</span>
                    </div>
                    <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
                      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-1">Labs</span>
                      <span className="text-xl font-bold text-purple-600">{sortedSchedule.filter(s => s.type === 'lab').length}</span>
                    </div>
                    <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
                      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-1">Meetings</span>
                      <span className="text-xl font-bold text-orange-600">{sortedSchedule.filter(s => s.type === 'meeting').length}</span>
                    </div>
                  </div>
                )}

                <div className="relative space-y-4">
                  {/* Timeline Line */}
                  <div className="absolute left-4 top-4 bottom-4 w-0.5 bg-gray-100 -z-10" />

                  {sortedSchedule.map((session, index) => (
                    <React.Fragment key={session.id}>
                      <motion.div 
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow group relative"
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex gap-4">
                            <div className={`mt-1 w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                              role === 'faculty' ? 'bg-indigo-50 text-indigo-600' : 'bg-emerald-50 text-emerald-600'
                            }`}>
                              {session.type === 'meeting' ? <Users size={16} /> :
                               session.type === 'lab' ? <Sparkles size={16} /> :
                               <BookOpen size={16} />}
                            </div>
                            <div>
                              <div className="flex items-center gap-2">
                                <h3 className="font-bold text-lg leading-tight">{session.subject}</h3>
                                {session.type && (
                                  <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${
                                    session.type === 'lecture' ? 'bg-blue-50 text-blue-600' :
                                    session.type === 'lab' ? 'bg-purple-50 text-purple-600' :
                                    session.type === 'meeting' ? 'bg-orange-50 text-orange-600' :
                                    'bg-gray-50 text-gray-600'
                                  }`}>
                                    {session.type}
                                  </span>
                                )}
                              </div>
                              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2 text-sm text-gray-500 font-medium">
                                <span className="flex items-center gap-1.5">
                                  <Clock size={14} />
                                  {session.startTime} - {session.endTime}
                                </span>
                                <span className="flex items-center gap-1.5">
                                  <MapPin size={14} />
                                  {session.location}
                                </span>
                                {session.batch && (
                                  <span className="flex items-center gap-1.5 text-indigo-600">
                                    <Users size={14} />
                                    {session.batch} {session.group ? `(${session.group})` : ''}
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                          <div className="flex gap-1">
                            <button 
                              onClick={() => startEdit(session)}
                              className="text-gray-300 hover:text-emerald-500 p-2 transition-colors"
                              title="Edit Session"
                            >
                              <Edit2 size={16} />
                            </button>
                            <button 
                              onClick={() => removeClass(session.id)}
                              className="text-gray-300 hover:text-red-500 p-2 transition-colors"
                              title="Delete Session"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </div>
                      </motion.div>

                      {/* Gap Indicator */}
                      {index < sortedSchedule.length - 1 && (
                        <div className="ml-12 py-2">
                          {timeToMinutes(sortedSchedule[index + 1].startTime) - timeToMinutes(session.endTime) > 0 ? (
                            <div className="flex items-center gap-3">
                              <div className="h-px flex-1 bg-dashed border-t border-dashed border-emerald-200" />
                              <div className="bg-emerald-50 text-emerald-700 text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full border border-emerald-100">
                                {timeToMinutes(sortedSchedule[index + 1].startTime) - timeToMinutes(session.endTime)} Min Gap
                              </div>
                              <div className="h-px flex-1 bg-dashed border-t border-dashed border-emerald-200" />
                            </div>
                          ) : (
                            <div className="flex items-center gap-3">
                              <div className="h-px flex-1 bg-dashed border-t border-dashed border-red-200" />
                              <div className="bg-red-50 text-red-700 text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full border border-red-100">
                                Back-to-Back
                              </div>
                              <div className="h-px flex-1 bg-dashed border-t border-dashed border-red-200" />
                            </div>
                          )}
                        </div>
                      )}
                    </React.Fragment>
                  ))}

                  {sortedSchedule.length === 0 && (
                    <div className="text-center py-20 bg-white rounded-3xl border-2 border-dashed border-gray-100">
                      <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Calendar className="text-gray-300" size={32} />
                      </div>
                      <h3 className="text-gray-400 font-medium">No classes added yet</h3>
                      <p className="text-sm text-gray-300 mt-1">Start by adding your first lecture</p>
                    </div>
                  )}
                </div>
              </section>
            </div>

            {/* Right Column: Insights & Recommendations */}
            <div className="lg:col-span-5 space-y-8">
          {/* Faculty Workload Balance (Something More) */}
          {role === 'faculty' && (
            <section className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
              <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                <LayoutDashboard className="text-indigo-600" size={20} />
                Workload Balance
              </h2>
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
                    <span>Teaching Load</span>
                    <span className="text-indigo-600">
                      {sortedSchedule.filter(s => s.type === 'lecture' || s.type === 'lab').length * 1.5} hrs / 8 hrs
                    </span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-indigo-500 transition-all duration-1000" 
                      style={{ width: `${(sortedSchedule.filter(s => s.type === 'lecture' || s.type === 'lab').length * 1.5 / 8) * 100}%` }}
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-indigo-50/50 p-4 rounded-2xl">
                    <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider block mb-1">Research</span>
                    <span className="text-lg font-bold text-indigo-700">2.5 hrs</span>
                  </div>
                  <div className="bg-emerald-50/50 p-4 rounded-2xl">
                    <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider block mb-1">Mentorship</span>
                    <span className="text-lg font-bold text-emerald-700">45 min</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-50">
                  <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Quick Actions</h3>
                  <div className="grid grid-cols-2 gap-2">
                    <button className="flex items-center gap-2 p-2 rounded-xl bg-gray-50 hover:bg-indigo-50 text-gray-600 hover:text-indigo-600 transition-all text-[11px] font-bold">
                      <CheckCircle size={14} /> Mark Attendance
                    </button>
                    <button className="flex items-center gap-2 p-2 rounded-xl bg-gray-50 hover:bg-indigo-50 text-gray-600 hover:text-indigo-600 transition-all text-[11px] font-bold">
                      <Upload size={14} /> Upload Notes
                    </button>
                  </div>
                </div>

                <div className="mt-6 p-4 bg-indigo-600 rounded-2xl text-white">
                  <div className="flex items-center gap-2 mb-2">
                    <Sparkles size={16} className="text-indigo-200" />
                    <span className="text-[10px] font-bold uppercase tracking-wider">Faculty Insight</span>
                  </div>
                  <p className="text-xs font-medium leading-relaxed">
                    You have a 2-hour gap after your Lab. This is the best time for deep research or grant writing.
                  </p>
                </div>
              </div>
            </section>
          )}

          {/* Gap Analysis */}
          <section className="bg-emerald-900 text-white p-8 rounded-3xl shadow-2xl relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-xl font-bold mb-2 flex items-center gap-2">
                <Sparkles size={20} />
                Gap Intelligence
              </h2>
              <p className="text-emerald-100/70 text-sm mb-6">We've identified {gaps.length} opportunities to boost your productivity today.</p>
              
              <div className="space-y-4">
                {gaps.length > 0 ? (
                  gaps.map((gap, i) => (
                    <div key={i} className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-4">
                      <div className="flex justify-between items-center mb-3">
                        <span className="text-xs font-bold uppercase tracking-wider text-emerald-300">Slot {i + 1}</span>
                        <span className="text-xs font-medium bg-emerald-500/20 px-2 py-1 rounded-lg">{gap.durationMinutes} Minutes</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="text-lg font-bold">{gap.startTime} - {gap.endTime}</div>
                        <ChevronRight className="text-emerald-300" size={20} />
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-4 text-emerald-300/50 italic text-sm">
                    No significant gaps detected.
                  </div>
                )}
              </div>
            </div>
            {/* Decorative circles */}
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-emerald-800 rounded-full blur-3xl opacity-50" />
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-emerald-700 rounded-full blur-3xl opacity-30" />
          </section>

          {/* Recommendations */}
          <section>
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Coffee className="text-emerald-600" size={20} />
              Recommended Activities
            </h2>
            <div className="space-y-4">
              {gaps.length > 0 ? (
                getSuggestionsForGap(
                  Math.max(...gaps.map(g => g.durationMinutes)),
                  gaps[0].startTime
                ).map((suggestion) => (
                  <motion.div 
                    whileHover={{ x: 5 }}
                    key={suggestion.id} 
                    className="bg-white p-4 rounded-2xl border border-gray-100 flex items-start gap-4 shadow-sm"
                  >
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                      suggestion.category === 'study' ? 'bg-blue-50 text-blue-600' :
                      suggestion.category === 'social' ? 'bg-orange-50 text-orange-600' :
                      suggestion.category === 'rest' ? 'bg-purple-50 text-purple-600' :
                      suggestion.category === 'prep' ? 'bg-emerald-50 text-emerald-600' :
                      suggestion.category === 'grading' ? 'bg-red-50 text-red-600' :
                      suggestion.category === 'research' ? 'bg-indigo-50 text-indigo-600' :
                      suggestion.category === 'mentorship' ? 'bg-pink-50 text-pink-600' :
                      suggestion.category === 'admin' ? 'bg-amber-50 text-amber-600' :
                      suggestion.category === 'design' ? 'bg-cyan-50 text-cyan-600' :
                      'bg-gray-50 text-gray-600'
                    }`}>
                      {suggestion.category === 'study' ? <BookOpen size={18} /> :
                       suggestion.category === 'social' ? <Users size={18} /> :
                       suggestion.category === 'rest' ? <Clock size={18} /> :
                       suggestion.category === 'prep' ? <Sparkles size={18} /> :
                       suggestion.category === 'grading' ? <CheckCircle size={18} /> :
                       suggestion.category === 'research' ? <Search size={18} /> :
                       suggestion.category === 'mentorship' ? <Heart size={18} /> :
                       suggestion.category === 'admin' ? <LayoutDashboard size={18} /> :
                       suggestion.category === 'design' ? <Sparkles size={18} /> :
                       <Info size={18} />}
                    </div>
                    <div>
                      <h4 className="font-bold text-sm">{suggestion.title}</h4>
                      <p className="text-xs text-gray-500 mt-1 leading-relaxed">{suggestion.description}</p>
                      
                      {suggestion.details && (
                        <ul className="mt-3 space-y-1.5">
                          {suggestion.details.map((detail, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-[11px] text-gray-600">
                              <div className="w-1 h-1 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
                              {detail}
                            </li>
                          ))}
                        </ul>
                      )}

                      {suggestion.location && (
                        <div className="flex items-center gap-1 mt-2 text-[10px] font-bold text-emerald-600 uppercase tracking-tight">
                          <MapPin size={10} />
                          {suggestion.location}
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))
              ) : (
                <div className="bg-gray-50 p-6 rounded-2xl text-center border border-dashed border-gray-200">
                  <p className="text-sm text-gray-400">Add classes with gaps to see recommendations</p>
                </div>
              )}
            </div>
          </section>

          {/* University Advocacy Section */}
          <section className="bg-white p-6 rounded-3xl border border-emerald-100 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600">
                <Users size={20} />
              </div>
              <div>
                <h3 className="font-bold text-lg">{role === 'faculty' ? 'Faculty Feedback' : 'Voice Your Concern'}</h3>
                <p className="text-xs text-gray-400 font-medium">{role === 'faculty' ? 'Improve teaching efficiency' : 'Advocate for a better schedule'}</p>
              </div>
            </div>
            
            <div className="bg-gray-50 rounded-2xl p-4 mb-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">{role === 'faculty' ? 'Total Non-Teaching Time' : 'Total Gap Time Today'}</span>
                <span className="text-sm font-bold text-emerald-600">
                  {gaps.reduce((acc, gap) => acc + gap.durationMinutes, 0)} Minutes
                </span>
              </div>
              <p className="text-[11px] text-gray-500 leading-relaxed italic mb-3">
                {role === 'faculty' 
                  ? '"We suggest the university to optimize faculty schedules to allow more dedicated time for research and student mentorship."'
                  : '"We suggest the university to minimize these gaps to help students maintain academic focus."'
                }
              </p>
              
              <textarea 
                value={userSuggestion}
                onChange={(e) => setUserSuggestion(e.target.value)}
                placeholder={role === 'faculty' ? "Type your feedback regarding teaching load or schedule optimization..." : "Type your specific suggestion to the administration here..."}
                className="w-full bg-white border border-gray-200 rounded-xl p-3 text-xs focus:ring-2 focus:ring-emerald-500 outline-none min-h-[80px] transition-all"
              />
            </div>

            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.button 
                  key="submit-btn"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => {
                    if (!userSuggestion.trim()) {
                      alert("Please type a suggestion before submitting.");
                      return;
                    }
                    setIsSubmitted(true);
                    setTimeout(() => {
                      setIsSubmitted(false);
                      setUserSuggestion('');
                    }, 5000);
                  }}
                  className="w-full bg-[#1A1A1A] hover:bg-black text-white font-bold py-3 rounded-xl transition-all active:scale-95 flex items-center justify-center gap-2"
                >
                  <Sparkles size={16} className="text-emerald-400" />
                  Submit Suggestion to CU
                </motion.button>
              ) : (
                <motion.div 
                  key="success-msg"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="w-full bg-emerald-50 text-emerald-700 font-bold py-3 rounded-xl flex items-center justify-center gap-2 border border-emerald-100"
                >
                  <Sparkles size={16} />
                  Suggestion Sent Successfully!
                </motion.div>
              )}
            </AnimatePresence>
            <p className="text-[10px] text-center text-gray-400 mt-3 font-medium">
              Your feedback helps the administration optimize future timetables.
            </p>
          </section>

          {/* Campus Hotspots */}
          <section>
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <MapPin className="text-emerald-600" size={20} />
              Productivity Hotspots
            </h2>
            <div className="grid grid-cols-1 gap-3">
              {CU_LOCATIONS.map(loc => (
                <div key={loc.id} className="bg-white px-4 py-3 rounded-xl border border-gray-100 flex items-center justify-between group cursor-pointer hover:border-emerald-200 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-emerald-500" />
                    <div>
                      <span className="text-sm font-bold">{loc.name}</span>
                      <span className="text-[10px] text-gray-400 ml-2 font-medium uppercase tracking-wider">{loc.block}</span>
                    </div>
                  </div>
                  <div className="flex gap-1">
                    {loc.amenities.slice(0, 2).map(a => (
                      <span key={a} className="text-[9px] bg-gray-50 text-gray-500 px-1.5 py-0.5 rounded font-bold uppercase">{a}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}
    </main>

      {/* Add Class Modal */}
      <AnimatePresence>
        {showAddModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                setShowAddModal(false);
                setEditingClass(null);
                setNewClass({ subject: '', startTime: '', endTime: '', location: '', type: 'lecture', batch: '', group: '' });
              }}
              className="absolute inset-0 bg-emerald-950/20 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white w-full max-w-md rounded-3xl shadow-2xl relative z-10 overflow-hidden"
            >
              <div className="p-8">
                <h3 className="text-2xl font-bold mb-6">{editingClass ? 'Edit' : 'Add New'} {role === 'faculty' ? 'Session' : 'Class'}</h3>
                <form onSubmit={addClass} className="space-y-5">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="col-span-2 sm:col-span-1">
                      <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">{role === 'faculty' ? 'Subject / Meeting' : 'Subject Name'}</label>
                      <input 
                        required
                        type="text" 
                        placeholder={role === 'faculty' ? "e.g. Advanced AI Lecture" : "e.g. Computer Networks"}
                        className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500 transition-all outline-none font-medium"
                        value={newClass.subject}
                        onChange={e => setNewClass({...newClass, subject: e.target.value})}
                      />
                    </div>
                    <div className="col-span-2 sm:col-span-1">
                      <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Session Type</label>
                      <select 
                        className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500 transition-all outline-none font-medium appearance-none"
                        value={newClass.type}
                        onChange={e => setNewClass({...newClass, type: e.target.value as any})}
                      >
                        <option value="lecture">Lecture</option>
                        <option value="lab">Lab</option>
                        <option value="meeting">Meeting</option>
                        <option value="office-hours">Office Hours</option>
                        <option value="exam-duty">Exam Duty</option>
                      </select>
                    </div>
                  </div>

                  {role === 'faculty' && (
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Target Batch</label>
                        <input 
                          type="text" 
                          placeholder="e.g. BE-CSE-2022-A"
                          className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500 transition-all outline-none font-medium"
                          value={newClass.batch}
                          onChange={e => setNewClass({...newClass, batch: e.target.value})}
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Group (Optional)</label>
                        <input 
                          type="text" 
                          placeholder="e.g. G1"
                          className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500 transition-all outline-none font-medium"
                          value={newClass.group}
                          onChange={e => setNewClass({...newClass, group: e.target.value})}
                        />
                      </div>
                    </div>
                  )}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Start Time</label>
                      <input 
                        required
                        type="time" 
                        className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500 transition-all outline-none font-medium"
                        value={newClass.startTime}
                        onChange={e => setNewClass({...newClass, startTime: e.target.value})}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">End Time</label>
                      <input 
                        required
                        type="time" 
                        className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500 transition-all outline-none font-medium"
                        value={newClass.endTime}
                        onChange={e => setNewClass({...newClass, endTime: e.target.value})}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Location / Block</label>
                    <input 
                      type="text" 
                      placeholder="e.g. B1-204"
                      className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500 transition-all outline-none font-medium"
                      value={newClass.location}
                      onChange={e => setNewClass({...newClass, location: e.target.value})}
                    />
                  </div>
                  <div className="pt-4 flex gap-3">
                    <button 
                      type="button"
                      onClick={() => {
                        setShowAddModal(false);
                        setEditingClass(null);
                        setNewClass({ subject: '', startTime: '', endTime: '', location: '', type: 'lecture', batch: '', group: '' });
                      }}
                      className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-600 font-bold py-3 rounded-xl transition-colors"
                    >
                      Cancel
                    </button>
                    <button 
                      type="submit"
                      className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl shadow-lg shadow-emerald-100 transition-all active:scale-95"
                    >
                      {editingClass ? 'Update' : 'Save'} {role === 'faculty' ? 'Session' : 'Class'}
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="max-w-5xl mx-auto px-6 py-12 border-t border-gray-100 text-center">
        <p className="text-sm text-gray-400 font-medium">Built for the Chandigarh University Community</p>
        <div className="flex items-center justify-center gap-6 mt-4">
          <span className="text-[10px] font-bold text-gray-300 uppercase tracking-widest">Time Management</span>
          <span className="text-[10px] font-bold text-gray-300 uppercase tracking-widest">Campus Life</span>
          <span className="text-[10px] font-bold text-gray-300 uppercase tracking-widest">Productivity</span>
        </div>
      </footer>
    </div>
  );
}
