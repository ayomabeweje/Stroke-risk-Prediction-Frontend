import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Landing = () => {
  // Animation variants
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  // Stroke info data
  const strokeSigns = [
    {
      title: "Face Drooping",
      description: "One side of the face may droop or become numb. Ask the person to smile to make it more noticeable.",
      icon: (
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },
    {
      title: "Arm Weakness",
      description: "One arm may become weak or numb. Ask the person to raise both arms to see if one drifts downward.",
      icon: (
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 11.5V14m0-2.5v-6a2 2 0 014 0v6m-4 0h4m-4 0h0M11 15h6m-6 0a3 3 0 01-3-3m0 0a3 3 0 100-6M16 11.5V14" />
        </svg>
      )
    },
    {
      title: "Speech Difficulty",
      description: "Speech may be slurred or strange. Ask the person to repeat a simple sentence to check for clarity.",
      icon: (
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
        </svg>
      )
    },
    {
      title: "Time to Call 911",
      description: "If someone shows any of these symptoms, even if they go away, call 911 and get them to the hospital immediately.",
      icon: (
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    }
  ];

  const riskFactors = [
    {
      title: "High Blood Pressure",
      description: "The leading cause of stroke and a major risk factor for stroke.",
      icon: (
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      )
    },
    {
      title: "Smoking",
      description: "Doubles the risk of stroke when compared to a nonsmoker.",
      icon: (
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },
    {
      title: "Diabetes",
      description: "Having diabetes increases your risk of stroke because it can damage blood vessels.",
      icon: (
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      )
    },
    {
      title: "Physical Inactivity",
      description: "Can lead to obesity, high blood pressure, high cholesterol, and diabetes.",
      icon: (
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
      )
    }
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="relative z-10 pb-8 bg-white sm:pb-16 md:pb-20 lg:max-w-2xl lg:w-full lg:pb-28 xl:pb-32">
            <main className="mt-10 mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28">
              <motion.div 
                className="sm:text-center lg:text-left"
                initial="hidden"
                animate="visible"
                variants={fadeIn}
                transition={{ duration: 0.8 }}
              >
                <h1 className="text-4xl tracking-tight font-extrabold text-gray-900 sm:text-5xl md:text-6xl">
                  <span className="block xl:inline">Predict stroke risk</span>{' '}
                  <span className="block text-black xl:inline">with AI</span>
                </h1>
                <p className="mt-3 text-base text-gray-600 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
                  Our advanced prediction system helps you monitor and assess your risk factors for stroke. Early detection saves lives.
                </p>
                <div className="mt-5 sm:mt-8 sm:flex sm:justify-center lg:justify-start">
                  <div className="rounded-md shadow">
                    <Link
                      to="/register"
                      className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-black hover:bg-gray-800 md:py-4 md:text-lg md:px-10"
                    >
                      Get Started
                    </Link>
                  </div>
                  <div className="mt-3 sm:mt-0 sm:ml-3">
                    <Link
                      to="/login"
                      className="w-full flex items-center justify-center px-8 py-3 border border-gray-300 text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 md:py-4 md:text-lg md:px-10"
                    >
                      Sign In
                    </Link>
                  </div>
                </div>
              </motion.div>
            </main>
          </div>
        </div>
        <motion.div 
          className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2"
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="h-56 w-full object-cover sm:h-72 md:h-96 lg:w-full lg:h-full bg-gradient-to-r from-gray-100 to-gray-200 flex items-center justify-center">
            {/* Brain visualization */}
            <motion.svg 
              className="w-64 h-64 text-gray-700" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="1.5" 
              strokeLinecap="round" 
              strokeLinejoin="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 2, delay: 0.5 }}
            >
              <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44A2.5 2.5 0 0 1 2 17.5v-11a2.5 2.5 0 0 1 2.5-2.5h.15a2.5 2.5 0 0 1 2.15-2.5H7a2.5 2.5 0 0 1 2.5 2.5v.15a2.5 2.5 0 0 1 0 4.7v1.3a2.5 2.5 0 0 1 0 4.7v1.3a2.5 2.5 0 0 1-2.15 2.5H7a2.5 2.5 0 0 1-2.15-2.5h-.15a2.5 2.5 0 0 1-2.15-2.5v-1.3a2.5 2.5 0 0 1 0-4.7v-1.3a2.5 2.5 0 0 1 2.15-2.5h.15a2.5 2.5 0 0 1 2.15-2.5M19.5 2a2.5 2.5 0 0 0-2.5 2.5v15a2.5 2.5 0 0 0 4.96.44A2.5 2.5 0 0 0 22 17.5v-11a2.5 2.5 0 0 0-2.5-2.5h-.15a2.5 2.5 0 0 0-2.15-2.5H17a2.5 2.5 0 0 0-2.5 2.5v.15a2.5 2.5 0 0 0 0 4.7v1.3a2.5 2.5 0 0 0 0 4.7v1.3a2.5 2.5 0 0 0 2.15 2.5h.15a2.5 2.5 0 0 0 2.15-2.5h.15a2.5 2.5 0 0 0 2.15-2.5v-1.3a2.5 2.5 0 0 0 0-4.7v-1.3a2.5 2.5 0 0 0-2.15-2.5h-.15a2.5 2.5 0 0 0-2.15-2.5" />
            </motion.svg>
          </div>
        </motion.div>
      </div>

      {/* Features Section */}
      <div className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:text-center">
            <h2 className="text-base text-gray-800 font-semibold tracking-wide uppercase">Features</h2>
            <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              Smart Stroke Risk Assessment
            </p>
            <p className="mt-4 max-w-2xl text-xl text-gray-500 lg:mx-auto">
              Our system uses advanced algorithms to analyze your health data and predict stroke risk.
            </p>
          </div>

          <div className="mt-10">
            <motion.div 
              className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              <motion.div 
                className="flex flex-col items-center p-6 bg-white rounded-lg shadow"
                variants={fadeIn}
              >
                <div className="flex items-center justify-center h-12 w-12 rounded-md bg-black text-white">
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <h3 className="mt-4 text-lg font-medium text-gray-900">Health Monitoring</h3>
                <p className="mt-2 text-base text-gray-500 text-center">
                  Track vital health metrics and see how they affect your risk profile over time.
                </p>
              </motion.div>

              <motion.div 
                className="flex flex-col items-center p-6 bg-white rounded-lg shadow"
                variants={fadeIn}
              >
                <div className="flex items-center justify-center h-12 w-12 rounded-md bg-gray-800 text-white">
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="mt-4 text-lg font-medium text-gray-900">Real-time Predictions</h3>
                <p className="mt-2 text-base text-gray-500 text-center">
                  Get instant risk assessments based on your latest health data inputs.
                </p>
              </motion.div>

              <motion.div 
                className="flex flex-col items-center p-6 bg-white rounded-lg shadow"
                variants={fadeIn}
              >
                <div className="flex items-center justify-center h-12 w-12 rounded-md bg-black text-white">
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="mt-4 text-lg font-medium text-gray-900">Early Warning System</h3>
                <p className="mt-2 text-base text-gray-500 text-center">
                  Receive alerts when our system detects concerning patterns in your health data.
                </p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Stroke Information Section */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:text-center mb-12">
            <h2 className="text-base text-gray-800 font-semibold tracking-wide uppercase">Be Informed</h2>
            <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              Understanding Stroke
            </p>
            <p className="mt-4 max-w-2xl text-xl text-gray-500 lg:mx-auto">
              A stroke occurs when blood flow to part of the brain is blocked or when a blood vessel in the brain bursts.
            </p>
          </div>
          
          {/* Know the Signs Section */}
          <motion.div
            className="mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={fadeIn}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Know the Signs: F.A.S.T.</h3>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {strokeSigns.map((sign, index) => (
                <motion.div 
                  key={sign.title} 
                  className="bg-gray-50 p-6 rounded-lg shadow-sm border border-gray-200"
                  whileHover={{ y: -5, transition: { duration: 0.2 } }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="flex items-center justify-center h-12 w-12 rounded-full bg-black text-white mx-auto mb-4">
                    {sign.icon}
                  </div>
                  <h4 className="text-lg font-medium text-gray-900 text-center mb-2">{sign.title}</h4>
                  <p className="text-gray-500 text-center">{sign.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
          
          {/* Risk Factors Section */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={fadeIn}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Common Risk Factors</h3>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {riskFactors.map((factor, index) => (
                <motion.div 
                  key={factor.title} 
                  className="bg-gray-50 p-6 rounded-lg shadow-sm border border-gray-200"
                  whileHover={{ y: -5, transition: { duration: 0.2 } }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="flex items-center justify-center h-12 w-12 rounded-full bg-gray-800 text-white mx-auto mb-4">
                    {factor.icon}
                  </div>
                  <h4 className="text-lg font-medium text-gray-900 text-center mb-2">{factor.title}</h4>
                  <p className="text-gray-500 text-center">{factor.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Stroke Statistics Section */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:text-center mb-10">
            <h2 className="text-3xl font-extrabold text-gray-900">Stroke By The Numbers</h2>
            <p className="mt-4 max-w-2xl text-xl text-gray-500 lg:mx-auto">
              Understanding the impact of stroke can help us take preventive measures.
            </p>
          </div>
          
          <motion.div 
            className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
          >
            <motion.div 
              className="bg-white rounded-lg shadow-lg p-6 text-center"
              variants={fadeIn}
            >
              <div className="text-5xl font-bold text-black mb-2">795,000</div>
              <p className="text-gray-600">People in the africa have a stroke each year</p>
            </motion.div>
            
            <motion.div 
              className="bg-white rounded-lg shadow-lg p-6 text-center"
              variants={fadeIn}
            >
              <div className="text-5xl font-bold text-black mb-2">80%</div>
              <p className="text-gray-600">Of strokes are preventable through lifestyle changes</p>
            </motion.div>
            
            <motion.div 
              className="bg-white rounded-lg shadow-lg p-6 text-center"
              variants={fadeIn}
            >
              <div className="text-5xl font-bold text-black mb-2">#5</div>
              <p className="text-gray-600">Stroke is the fifth leading cause of death </p>
            </motion.div>
            
            <motion.div 
              className="bg-white rounded-lg shadow-lg p-6 text-center"
              variants={fadeIn}
            >
              <div className="text-5xl font-bold text-black mb-2">3-4.5</div>
              <p className="text-gray-600">Hours is the window for most effective stroke treatment</p>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-black">
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:py-16 lg:px-8 lg:flex lg:items-center lg:justify-between">
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            <span className="block">Ready to take control of your health?</span>
            <span className="block text-gray-300">Join our stroke prediction system today.</span>
          </h2>
          <div className="mt-8 flex lg:mt-0 lg:flex-shrink-0">
            <div className="inline-flex rounded-md shadow">
              <Link
                to="/register"
                className="inline-flex items-center justify-center px-5 py-3 border border-transparent text-base font-medium rounded-md text-black bg-white hover:bg-gray-100"
              >
                Get started
              </Link>
            </div>
            <div className="ml-3 inline-flex rounded-md shadow">
              <Link
                to="/login"
                className="inline-flex items-center justify-center px-5 py-3 border border-white text-base font-medium rounded-md text-white bg-transparent hover:bg-gray-800"
              >
                Sign in
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Landing;