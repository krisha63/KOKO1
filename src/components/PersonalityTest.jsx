
// import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";
// import {
//   Brain,
//   Users,
//   Target,
//   Clock,
//   CheckCircle,
//   ArrowRight,
//   Lightbulb,
//   Star,
// } from "lucide-react";

// export default function PersonalityApp({ onSelectTest }) {
//   const [selectedTest, setSelectedTest] = useState(null);

//   const handleTestSelection = (testType) => {
//     setSelectedTest(testType);
//     if (onSelectTest) {
//       onSelectTest(testType);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
//       <div className="max-w-6xl mx-auto p-6 space-y-8">
//         {/* Header Section */}
//         <div className="text-center space-y-4 py-8">
//           <div className="flex justify-center mb-6">
//             <div className="p-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full">
//               <Brain className="w-12 h-12 text-white" />
//             </div>
//           </div>
//           <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
//             Discover Your Personality
//           </h1>
//           <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
//             Unlock insights about yourself with scientifically-backed personality
//             assessments. Choose from two comprehensive testing approaches to
//             understand your unique traits and characteristics.
//           </p>
//         </div>

//         {/* Test Options */}
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
//           {/* 16 Personalities Test */}
//           <Card className="group hover:shadow-xl transition-all duration-300 border-2 hover:border-blue-300 cursor-pointer relative overflow-hidden">
//             <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-indigo-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
//             <CardHeader className="relative z-10">
//               <div className="flex items-center justify-between mb-4">
//                 <div className="p-3 bg-blue-100 rounded-full group-hover:bg-blue-200 transition-colors">
//                   <Users className="w-8 h-8 text-blue-600" />
//                 </div>
//                 <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-200">
//                   Most Popular
//                 </Badge>
//               </div>
//               <CardTitle className="text-2xl font-bold text-blue-800">
//                 16 Personalities Test
//               </CardTitle>
//               <CardDescription className="text-base">
//                 Based on Myers-Briggs Type Indicator (MBTI) framework
//               </CardDescription>
//             </CardHeader>
//             <CardContent className="relative z-10 space-y-6">
//               <p className="text-slate-600 leading-relaxed">
//                 Discover your personality type through four key dimensions:
//                 Extraversion vs Introversion, Sensing vs Intuition, Thinking vs
//                 Feeling, and Judging vs Perceiving.
//               </p>
//               <div className="space-y-4">
//                 <div className="flex items-center gap-3">
//                   <Target className="w-5 h-5 text-blue-600" />
//                   <span className="text-sm font-medium">
//                     16 distinct personality types
//                   </span>
//                 </div>
//                 <div className="flex items-center gap-3">
//                   <Clock className="w-5 h-5 text-blue-600" />
//                   <span className="text-sm font-medium">60 comprehensive questions</span>
//                 </div>
//                 <div className="flex items-center gap-3">
//                   <CheckCircle className="w-5 h-5 text-blue-600" />
//                   <span className="text-sm font-medium">
//                     Career & relationship insights
//                   </span>
//                 </div>
//                 <div className="flex items-center gap-3">
//                   <Lightbulb className="w-5 h-5 text-blue-600" />
//                   <span className="text-sm font-medium">
//                     Personal growth recommendations
//                   </span>
//                 </div>
//               </div>
//               <Button
//                 onClick={() => handleTestSelection("16personalities")}
//                 className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 text-lg font-semibold group-hover:bg-blue-700 transition-colors"
//               >
//                 Take 16 Personalities Test
//                 <ArrowRight className="w-5 h-5 ml-2" />
//               </Button>
//             </CardContent>
//           </Card>

//           {/* Big Five Test */}
//           <Card className="group hover:shadow-xl transition-all duration-300 border-2 hover:border-purple-300 cursor-pointer relative overflow-hidden">
//             <div className="absolute inset-0 bg-gradient-to-br from-purple-50 to-pink-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
//             <CardHeader className="relative z-10">
//               <div className="flex items-center justify-between mb-4">
//                 <div className="p-3 bg-purple-100 rounded-full group-hover:bg-purple-200 transition-colors">
//                   <Star className="w-8 h-8 text-purple-600" />
//                 </div>
//                 <Badge className="bg-purple-100 text-purple-800 hover:bg-purple-200">
//                   Scientific
//                 </Badge>
//               </div>
//               <CardTitle className="text-2xl font-bold text-purple-800">
//                 Big Five Test
//               </CardTitle>
//               <CardDescription className="text-base">
//                 Based on the Five-Factor Model of personality psychology
//               </CardDescription>
//             </CardHeader>
//             <CardContent className="relative z-10 space-y-6">
//               <p className="text-slate-600 leading-relaxed">
//                 Measure your personality across five major dimensions: Openness,
//                 Conscientiousness, Extraversion, Agreeableness, and Neuroticism (OCEAN
//                 model).
//               </p>
//               <div className="space-y-4">
//                 <div className="flex items-center gap-3">
//                   <Target className="w-5 h-5 text-purple-600" />
//                   <span className="text-sm font-medium">
//                     5 core personality dimensions
//                   </span>
//                 </div>
//                 <div className="flex items-center gap-3">
//                   <Clock className="w-5 h-5 text-purple-600" />
//                   <span className="text-sm font-medium">44 research-based questions</span>
//                 </div>
//                 <div className="flex items-center gap-3">
//                   <CheckCircle className="w-5 h-5 text-purple-600" />
//                   <span className="text-sm font-medium">Percentage-based scoring</span>
//                 </div>
//                 <div className="flex items-center gap-3">
//                   <Lightbulb className="w-5 h-5 text-purple-600" />
//                   <span className="text-sm font-medium">Academic & research insights</span>
//                 </div>
//               </div>
//               <div className="space-y-3">
//                 <h4 className="font-semibold text-slate-700">The Five Factors:</h4>
//                 <div className="space-y-2">
//                   <div className="flex items-center gap-2">
//                     <div className="w-3 h-3 bg-red-400 rounded-full"></div>
//                     <span className="text-sm font-medium">Openness to Experience</span>
//                   </div>
//                   <div className="flex items-center gap-2">
//                     <div className="w-3 h-3 bg-blue-400 rounded-full"></div>
//                     <span className="text-sm font-medium">Conscientiousness</span>
//                   </div>
//                   <div className="flex items-center gap-2">
//                     <div className="w-3 h-3 bg-green-400 rounded-full"></div>
//                     <span className="text-sm font-medium">Extraversion</span>
//                   </div>
//                   <div className="flex items-center gap-2">
//                     <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
//                     <span className="text-sm font-medium">Agreeableness</span>
//                   </div>
//                   <div className="flex items-center gap-2">
//                     <div className="w-3 h-3 bg-purple-400 rounded-full"></div>
//                     <span className="text-sm font-medium">Neuroticism</span>
//                   </div>
//                 </div>
//               </div>
//               <Button
//                 onClick={() => handleTestSelection("bigfive")}
//                 className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 text-lg font-semibold group-hover:bg-purple-700 transition-colors"
//               >
//                 Take Big Five Test
//                 <ArrowRight className="w-5 h-5 ml-2" />
//               </Button>
//             </CardContent>
//           </Card>
//         </div>

//         {/* Footer */}
//         <div className="text-center py-8 border-t border-slate-200">
//           <p className="text-slate-500">
//             Both tests are completely free and your results are private. Start
//             your personality discovery journey today!
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }

