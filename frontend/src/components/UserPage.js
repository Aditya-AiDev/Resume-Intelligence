import React, { useState } from 'react';
import axios from 'axios';

function UserPage() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [preview, setPreview] = useState(null);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setPreview(selectedFile.name);
    }
  };

  const handleUpload = async () => {
    if (!file) return;
    
    setLoading(true);
    const formData = new FormData();
    formData.append('file', file);
    
    try {
      const response = await axios.post('http://localhost:5000/api/upload-resume', formData);
      setResult(response.data);
    } catch (error) {
      alert('Error uploading resume');
    }
    setLoading(false);
  };

  const triggerFileInput = () => {
    document.getElementById('fileInput').click();
  };

  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8 max-w-6xl">
      <div className="text-center mb-6 sm:mb-8">
        <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-700 dark:text-gray-300 mt-4 sm:mt-6">Upload your resume and get smart recommendations</h2>
      </div>

      <div className="gradient-card dark:bg-gray-800 p-6 sm:p-8 rounded-xl shadow-xl mb-6">
        <div className="flex flex-col items-center">
          <div 
            onClick={triggerFileInput}
            className="cursor-pointer flex flex-col items-center justify-center border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-8 sm:p-12 hover:border-primary dark:hover:border-accent transition w-full max-w-md bg-white dark:bg-gray-700"
          >
            {preview ? (
              <div className="text-center">
                <svg className="w-16 h-16 sm:w-20 sm:h-20 mx-auto text-success mb-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 2a2 2 0 00-2 2v8a2 2 0 002 2h6a2 2 0 002-2V6.414A2 2 0 0016.414 5L14 2.586A2 2 0 0012.586 2H9z" />
                  <path d="M3 8a2 2 0 012-2v10h8a2 2 0 01-2 2H5a2 2 0 01-2-2V8z" />
                </svg>
                <p className="text-sm sm:text-base font-semibold text-gray-700 dark:text-gray-200 break-all px-2">{preview}</p>
                <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-2">Click to change file</p>
              </div>
            ) : (
              <div className="text-center">
                <img src="/img/file_icon.png" alt="Upload" className="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-4" />
                <p className="text-sm sm:text-base font-semibold text-gray-700 dark:text-gray-200">Click to upload resume</p>
                <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-2">PDF files only</p>
              </div>
            )}
          </div>
          
          <input 
            id="fileInput"
            type="file" 
            accept=".pdf" 
            onChange={handleFileChange}
            className="hidden"
          />
          
          <button 
            onClick={handleUpload}
            disabled={!file || loading}
            className="mt-6 gradient-success text-white px-6 sm:px-8 py-2 sm:py-3 rounded-lg hover:opacity-90 disabled:bg-gray-400 disabled:opacity-50 transition text-sm sm:text-base font-semibold w-full sm:w-auto shadow-lg"
          >
            {loading ? 'Analyzing...' : 'Upload Resume'}
          </button>
        </div>
      </div>

      {result && (
        <div className="space-y-4 sm:space-y-6">
          <div className="gradient-card dark:bg-gray-800 p-4 sm:p-6 rounded-xl shadow-xl">
            <h3 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-success to-primary bg-clip-text text-transparent mb-4">Hello {result.name}!</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 text-sm sm:text-base text-gray-700 dark:text-gray-200">
              <div><strong>Name:</strong> {result.name}</div>
              <div><strong>Email:</strong> {result.email}</div>
              <div><strong>Contact:</strong> {result.mobile}</div>
              <div><strong>Pages:</strong> {result.pages}</div>
              <div className="col-span-1 sm:col-span-2">
                <span className={`px-4 py-2 rounded-full font-semibold text-sm sm:text-base ${
                  result.level === 'Beginner' ? 'bg-gradient-to-r from-danger to-orange-500 text-white' :
                  result.level === 'Intermediate' ? 'bg-gradient-to-r from-success to-emerald-500 text-white' :
                  'bg-gradient-to-r from-warning to-yellow-500 text-white'
                }`}>
                  {result.level} Level
                </span>
              </div>
            </div>
          </div>

          <div className="gradient-card dark:bg-gray-800 p-4 sm:p-6 rounded-xl shadow-xl">
            <h4 className="text-lg sm:text-xl font-bold mb-3 text-gray-800 dark:text-white">Your Current Skills</h4>
            <div className="flex flex-wrap gap-2">
              {result.skills.map((skill, idx) => (
                <span key={idx} className="bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-900 dark:to-purple-900 text-primary dark:text-blue-300 px-3 py-1 rounded-full text-xs sm:text-sm">{skill}</span>
              ))}
            </div>
          </div>

          {result.field && (
            <>
              <div className="gradient-card dark:bg-gray-800 p-4 sm:p-6 rounded-xl shadow-xl">
                <h4 className="text-lg sm:text-xl font-bold bg-gradient-to-r from-success to-emerald-600 bg-clip-text text-transparent mb-3">Our analysis says you are looking for {result.field} Jobs</h4>
                <h5 className="font-semibold mb-2 text-sm sm:text-base text-gray-700 dark:text-gray-200">Recommended Skills:</h5>
                <div className="flex flex-wrap gap-2">
                  {result.recommended_skills.map((skill, idx) => (
                    <span key={idx} className="gradient-success text-white px-3 py-1 rounded-full text-xs sm:text-sm shadow">{skill}</span>
                  ))}
                </div>
              </div>

              <div className="gradient-card dark:bg-gray-800 p-4 sm:p-6 rounded-xl shadow-xl">
                <h4 className="text-lg sm:text-xl font-bold mb-3 text-gray-800 dark:text-white">Recommended Courses 🎓</h4>
                <ul className="space-y-2 text-sm sm:text-base">
                  {result.courses.map((course, idx) => (
                    <li key={idx}>
                      <a href={course[1]} target="_blank" rel="noopener noreferrer" className="text-primary dark:text-blue-400 hover:underline break-words">
                        ({idx + 1}) {course[0]}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </>
          )}

          <div className="gradient-card dark:bg-gray-800 p-4 sm:p-6 rounded-xl shadow-xl">
            <h4 className="text-lg sm:text-xl font-bold mb-3 text-gray-800 dark:text-white">Resume Score 📝</h4>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-6">
              <div className="gradient-primary h-6 rounded-full transition-all duration-1000 shadow-lg" style={{width: `${result.score}%`}}></div>
            </div>
            <p className="mt-2 text-base sm:text-lg font-semibold text-gray-700 dark:text-gray-200">Your Score: {result.score}</p>
          </div>

          <div className="gradient-card dark:bg-gray-800 p-4 sm:p-6 rounded-xl shadow-xl">
            <h4 className="text-lg sm:text-xl font-bold mb-3 text-gray-800 dark:text-white">Resume Writing Tips 💡</h4>
            <iframe 
              width="100%" 
              height="315"
              src={result.resume_video.replace('youtu.be/', 'www.youtube.com/embed/')}
              title="Resume Tips"
              className="rounded-lg sm:h-96 lg:h-[600px]"
            ></iframe>
          </div>

          <div className="gradient-card dark:bg-gray-800 p-4 sm:p-6 rounded-xl shadow-xl">
            <h4 className="text-lg sm:text-xl font-bold mb-3 text-gray-800 dark:text-white">Interview Tips 💡</h4>
            <iframe 
              width="100%" 
              height="315"
              src={result.interview_video.replace('youtu.be/', 'www.youtube.com/embed/')}
              title="Interview Tips"
              className="rounded-lg sm:h-96 lg:h-[600px]"
            ></iframe>
          </div>
        </div>
      )}
    </div>
  );
}

export default UserPage;
