import React, { useState } from 'react';
import { Search, GraduationCap, Calendar, User, FileText, Award, Download, Printer } from 'lucide-react';
import Footer from './Footer/Footer';
import Header from './Header/Header'
import CustomCursor from './customcursor/cursor';
const RCSResultPage = () => {
  const [searchType, setSearchType] = useState('rollNumber');
  const [searchValue, setSearchValue] = useState('');
  const [selectedExam, setSelectedExam] = useState('');
  const [selectedYear, setSelectedYear] = useState('');
  const [showResult, setShowResult] = useState(false);

  // Sample result data
  const sampleResult = {
    studentName: "Muhammad Ahmad Khan",
    rollNumber: "2024-CS-001",
    fatherName: "Khan Muhammad",
    examType: "Final Term Examination",
    semester: "Fall 2024",
    program: "Bachelor of Computer Science",
    totalMarks: 500,
    obtainedMarks: 432,
    percentage: 86.4,
    grade: "A",
    status: "Pass",
    subjects: [
      { name: "Data Structures", marks: 85, total: 100, grade: "A" },
      { name: "Database Systems", marks: 88, total: 100, grade: "A" },
      { name: "Web Development", marks: 92, total: 100, grade: "A+" },
      { name: "Software Engineering", marks: 82, total: 100, grade: "A-" },
      { name: "Computer Networks", marks: 85, total: 100, grade: "A" }
    ]
  };

  const examTypes = [
    "Mid Term Examination",
    "Final Term Examination", 
    "Annual Examination",
    "Supplementary Examination"
  ];

  const years = ["2024", "2023", "2022", "2021", "2020"];

  const handleSearch = () => {
    if (searchValue && selectedExam && selectedYear) {
      setShowResult(true);
    }
  };

  const handleReset = () => {
    setSearchValue('');
    setSelectedExam('');
    setSelectedYear('');
    setShowResult(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
    {/* CustomCursor */}
      <CustomCursor />
        {/* Header */}
     <Header/>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!showResult ? (
          /* Search Form */
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
              <div className="text-center mb-8">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FileText className="h-8 w-8 text-blue-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Search Results</h2>
                <p className="text-gray-600">Enter your details to view examination results</p>
              </div>

              <div className="space-y-6">
                {/* Search Type Selection */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">Search By</label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => setSearchType('rollNumber')}
                      className={`p-3 rounded-lg border-2 text-sm font-medium transition-all ${
                        searchType === 'rollNumber'
                          ? 'border-blue-600 bg-blue-50 text-blue-700'
                          : 'border-gray-200 text-gray-600 hover:border-gray-300'
                      }`}
                    >
                      Roll Number
                    </button>
                    <button
                      onClick={() => setSearchType('registration')}
                      className={`p-3 rounded-lg border-2 text-sm font-medium transition-all ${
                        searchType === 'registration'
                          ? 'border-blue-600 bg-blue-50 text-blue-700'
                          : 'border-gray-200 text-gray-600 hover:border-gray-300'
                      }`}
                    >
                      Registration No.
                    </button>
                  </div>
                </div>

                {/* Search Input */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    {searchType === 'rollNumber' ? 'Roll Number' : 'Registration Number'}
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      type="text"
                      value={searchValue}
                      onChange={(e) => setSearchValue(e.target.value)}
                      placeholder={`Enter ${searchType === 'rollNumber' ? 'roll number' : 'registration number'}`}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>

                {/* Exam Type */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Examination Type</label>
                  <select
                    value={selectedExam}
                    onChange={(e) => setSelectedExam(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select Examination</option>
                    {examTypes.map((exam, index) => (
                      <option key={index} value={exam}>{exam}</option>
                    ))}
                  </select>
                </div>

                {/* Year */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Year</label>
                  <select
                    value={selectedYear}
                    onChange={(e) => setSelectedYear(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select Year</option>
                    {years.map((year, index) => (
                      <option key={index} value={year}>{year}</option>
                    ))}
                  </select>
                </div>

                {/* Search Button */}
                <button
                  onClick={handleSearch}
                  disabled={!searchValue || !selectedExam || !selectedYear}
                  className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center space-x-2"
                >
                  <Search className="h-5 w-5" />
                  <span>Search Result</span>
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* Result Display */
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
              {/* Result Header */}
              <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-6 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-bold mb-1">Examination Result</h2>
                    <p className="text-blue-100">{sampleResult.examType} - {selectedYear}</p>
                  </div>
                  <div className="flex space-x-3">
                    <button className="bg-white bg-opacity-20 hover:bg-opacity-30 px-4 py-2 rounded-lg transition-colors flex items-center space-x-2">
                      <Download className="h-4 w-4" />
                      <span className="text-sm">Download</span>
                    </button>
                    <button className="bg-white bg-opacity-20 hover:bg-opacity-30 px-4 py-2 rounded-lg transition-colors flex items-center space-x-2">
                      <Printer className="h-4 w-4" />
                      <span className="text-sm">Print</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Student Information */}
              <div className="p-8">
                <div className="grid md:grid-cols-2 gap-6 mb-8">
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Student Name</label>
                      <p className="text-lg font-semibold text-gray-900">{sampleResult.studentName}</p>
                    </div>
                    <div>
                      <label className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Father's Name</label>
                      <p className="text-lg text-gray-700">{sampleResult.fatherName}</p>
                    </div>
                    <div>
                      <label className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Program</label>
                      <p className="text-lg text-gray-700">{sampleResult.program}</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Roll Number</label>
                      <p className="text-lg font-semibold text-gray-900">{sampleResult.rollNumber}</p>
                    </div>
                    <div>
                      <label className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Semester</label>
                      <p className="text-lg text-gray-700">{sampleResult.semester}</p>
                    </div>
                    <div>
                      <label className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Status</label>
                      <span className={`inline-flex px-3 py-1 text-sm font-semibold rounded-full ${
                        sampleResult.status === 'Pass' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {sampleResult.status}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Overall Result */}
                <div className="bg-gray-50 rounded-xl p-6 mb-8">
                  <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                    <Award className="h-5 w-5 mr-2 text-blue-600" />
                    Overall Result
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="text-center">
                      <p className="text-2xl font-bold text-blue-600">{sampleResult.obtainedMarks}</p>
                      <p className="text-sm text-gray-500">Obtained Marks</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-gray-700">{sampleResult.totalMarks}</p>
                      <p className="text-sm text-gray-500">Total Marks</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-green-600">{sampleResult.percentage}%</p>
                      <p className="text-sm text-gray-500">Percentage</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-purple-600">{sampleResult.grade}</p>
                      <p className="text-sm text-gray-500">Grade</p>
                    </div>
                  </div>
                </div>

                {/* Subject-wise Results */}
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Subject-wise Results</h3>
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse">
                      <thead>
                        <tr className="bg-gray-50">
                          <th className="text-left py-3 px-4 font-semibold text-gray-700 border-b">Subject</th>
                          <th className="text-center py-3 px-4 font-semibold text-gray-700 border-b">Marks Obtained</th>
                          <th className="text-center py-3 px-4 font-semibold text-gray-700 border-b">Total Marks</th>
                          <th className="text-center py-3 px-4 font-semibold text-gray-700 border-b">Grade</th>
                        </tr>
                      </thead>
                      <tbody>
                        {sampleResult.subjects.map((subject, index) => (
                          <tr key={index} className="hover:bg-gray-50">
                            <td className="py-3 px-4 border-b text-gray-900">{subject.name}</td>
                            <td className="py-3 px-4 border-b text-center font-semibold text-blue-600">{subject.marks}</td>
                            <td className="py-3 px-4 border-b text-center text-gray-700">{subject.total}</td>
                            <td className="py-3 px-4 border-b text-center">
                              <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                                {subject.grade}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 mt-8 pt-6 border-t">
                  <button
                    onClick={handleReset}
                    className="flex-1 bg-gray-600 hover:bg-gray-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
                  >
                    Search Another Result
                  </button>
                  <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center space-x-2">
                    <Download className="h-5 w-5" />
                    <span>Download Result</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
    <Footer/>
    </div>
  );
};

export default RCSResultPage;