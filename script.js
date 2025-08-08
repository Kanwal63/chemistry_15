document.addEventListener("DOMContentLoaded", () => {
    // ==============================================================================
    // Chapter 15 MCQs Data
    // ==============================================================================
    const questions_data = [
        {"question": "What percentage of the human body consists of water?", "urdu_question": "انسانی جسم کا کتنا فیصد حصہ پانی پر مشتمل ہوتا ہے؟", "options": ["50%", "60%", "70%", "80%"], "answer": "70%"},
        {"question": "Water provides an environment for which type of organisms?", "urdu_question": "پانی کس قسم کے جانداروں کے لیے ماحول فراہم کرتا ہے؟", "options": ["Land animals", "Desert plants", "Aquatic animals and plants", "Birds"], "answer": "Aquatic animals and plants"},
        {"question": "What has been a major factor in determining human health and welfare since ages?", "urdu_question": "انسانی صحت اور فلاح و بہبود کا تعین کرنے میں قدیم زمانے سے ایک اہم عنصر کیا رہا ہے؟", "options": ["Food quality", "Air quality", "Quality of drinking water", "Shelter availability"], "answer": "Quality of drinking water"},
        {"question": "Rapid production and use of synthetic chemicals after World War II have mainly polluted:", "urdu_question": "دوسری جنگ عظیم کے بعد مصنوعی کیمیکلز کی تیزی سے پیداوار اور استعمال نے بنیادی طور پر کس چیز کو آلودہ کیا ہے؟", "options": ["Air supplies", "Food supplies", "Water supplies", "Soil quality"], "answer": "Water supplies"},
        {"question": "Which of the following is a threat to groundwater?", "urdu_question": "درج ذیل میں سے کون سا زمینی پانی کے لیے خطرہ ہے؟", "options": ["Rainfall", "Waste chemical dumps and landfills", "Forests", "Natural springs"], "answer": "Waste chemical dumps and landfills"},
        {"question": "What poses the greatest threat to water supplies, especially in urban areas, currently?", "urdu_question": "موجودہ دور میں خاص طور پر شہری علاقوں میں پانی کی فراہمی کے لیے سب سے بڑا خطرہ کیا ہے؟", "options": ["Drought", "Waterborne toxic chemicals", "Over-extraction", "Industrial waste"], "answer": "Waterborne toxic chemicals"},
        {"question": "Understanding the sources and effects of water pollution is essential for:", "urdu_question": "پانی کی آلودگی کے ذرائع اور اثرات کو سمجھنا کس کے لیے ضروری ہے؟", "options": ["Increasing water consumption", "Controlling this alarming threat", "Building more dams", "Promoting agriculture"], "answer": "Controlling this alarming threat"},
        {"question": "What percentage of the world's water do oceans contain?", "urdu_question": "سمندروں میں دنیا کا کتنا فیصد پانی موجود ہے؟", "options": ["50%", "75%", "90%", "97%"], "answer": "97%"},
        {"question": "Besides oceans, water is also present in the form of:", "urdu_question": "سمندروں کے علاوہ، پانی کس شکل میں بھی موجود ہے؟", "options": ["Volcanoes", "Glaciers, ice caps, groundwater", "Deserts", "Magma"], "answer": "Glaciers, ice caps, groundwater"},
        {"question": "Only what percentage of the total water on Earth is potable (fit for drinking)?", "urdu_question": "زمین پر کل پانی کا صرف کتنا فیصد پینے کے قابل ہے؟", "options": ["1%", "5%", "0.2%", "10%"], "answer": "0.2%"},
        {"question": "Pure water is a clear, colourless, odourless and tasteless liquid with what reaction to litmus?", "urdu_question": "خالص پانی ایک صاف، بے رنگ، بے بو اور بے ذائقہ مائع ہے جو لٹمس کے ساتھ کیا ردعمل ظاہر کرتا ہے؟", "options": ["Acidic", "Basic", "Neutral", "Corrosive"], "answer": "Neutral"},
        {"question": "What is the freezing point of pure water at sea level?", "urdu_question": "سمندر کی سطح پر خالص پانی کا نقطہ انجماد کیا ہے؟", "options": ["-10°C", "0°C", "10°C", "100°C"], "answer": "0°C"},
        {"question": "What is the boiling point of pure water at sea level?", "urdu_question": "سمندر کی سطح پر خالص پانی کا نقطہ کھولاؤ کیا ہے؟", "options": ["50°C", "75°C", "100°C", "120°C"], "answer": "100°C"},
        {"question": "The maximum density of water is at what temperature?", "urdu_question": "پانی کی زیادہ سے زیادہ کثافت کس درجہ حرارت پر ہوتی ہے؟", "options": ["0°C", "4°C", "10°C", "25°C"], "answer": "4°C"},
        {"question": "Water is an excellent solvent for which types of compounds?", "urdu_question": "پانی کن قسم کے مرکبات کے لیے ایک بہترین محلول ہے؟", "options": ["Non-polar only", "Ionic only", "Molecular only", "Ionic as well as molecular compounds"], "answer": "Ionic as well as molecular compounds"},
        {"question": "What is the approximate heat capacity of water?", "urdu_question": "پانی کی تقریباً حرارتی گنجائش کیا ہے؟", "options": ["1.0 Jg-1K-1", "2.1 Jg-1K-1", "4.2 Jg-1K-1", "8.4 Jg-1K-1"], "answer": "4.2 Jg-1K-1"},
        {"question": "Water's high heat capacity is responsible for keeping what within limits?", "urdu_question": "پانی کی زیادہ حرارتی گنجائش کس چیز کو حد میں رکھنے کے لیے ذمہ دار ہے؟", "options": ["Ocean levels", "Atmospheric pressure", "Earth’s temperature", "Humidity"], "answer": "Earth’s temperature"},
        {"question": "What property of water is responsible for its high capillary action?", "urdu_question": "پانی کی کون سی خاصیت اس کے زیادہ کیپلیری ایکشن کے لیے ذمہ دار ہے؟", "options": ["Low density", "High viscosity", "High surface tension", "Low freezing point"], "answer": "High surface tension"},
        {"question": "Capillary action in plants allows water to rise from where to where?", "urdu_question": "پودوں میں کیپلیری ایکشن پانی کو کہاں سے کہاں تک بڑھنے کی اجازت دیتا ہے؟", "options": ["Leaves to roots", "Flowers to stem", "Roots to leaves", "Soil to roots"], "answer": "Roots to leaves"},
        {"question": "Water is a universal solvent because of its polarity and:", "urdu_question": "پانی اپنی پولرٹی اور کس وجہ سے ایک عالمی محلول ہے؟", "options": ["High density", "Low boiling point", "Hydrogen bonding ability", "Non-conductivity"], "answer": "Hydrogen bonding ability"},
        {"question": "What type of water produces lather easily with soap?", "urdu_question": "صابن کے ساتھ آسانی سے جھاگ کون سا پانی پیدا کرتا ہے؟", "options": ["Hard water", "Soft water", "Salty water", "Acidic water"], "answer": "Soft water"},
        {"question": "What type of water does not produce lather easily with soap?", "urdu_question": "صابن کے ساتھ آسانی سے جھاگ کون سا پانی پیدا نہیں کرتا؟", "options": ["Soft water", "Distilled water", "Hard water", "Rainwater"], "answer": "Hard water"},
        {"question": "Temporary hardness of water is due to the presence of:", "urdu_question": "پانی کی عارضی سختی کس کی موجودگی کی وجہ سے ہوتی ہے؟", "options": ["Sulfates of calcium and magnesium", "Chlorides of calcium and magnesium", "Bicarbonates of calcium and magnesium", "Nitrates of calcium and magnesium"], "answer": "Bicarbonates of calcium and magnesium"},
        {"question": "Which method is commonly used to remove temporary hardness by boiling?", "urdu_question": "عارضی سختی کو ابال کر دور کرنے کے لیے کون سا طریقہ عام طور पर استعمال ہوتا ہے؟", "options": ["Distillation", "Filtration", "Boiling", "Chlorination"], "answer": "Boiling"},
        {"question": "Permanent hardness of water is caused by the presence of:", "urdu_question": "پانی کی مستقل سختی کس کی موجودگی کی وجہ سے ہوتی ہے؟", "options": ["Bicarbonates", "Sulfates and chlorides of calcium and magnesium", "Sodium salts", "Potassium salts"], "answer": "Sulfates and chlorides of calcium and magnesium"},
        {"question": "Which of these is a method to remove permanent hardness from water?", "urdu_question": "ان میں سے کون سا طریقہ پانی سے مستقل سختی کو دور کرنے کا ہے؟", "options": ["Aeration", "Adding washing soda", "Boiling", "Freezing"], "answer": "Adding washing soda"},
        {"question": "The use of ion-exchange resins is a method for removing what type of hardness?", "urdu_question": "آئن-ایکسچینج رالوں کا استعمال کس قسم کی سختی کو دور کرنے کا طریقہ ہے؟", "options": ["Only temporary hardness", "Only permanent hardness", "Both temporary and permanent hardness", "No hardness"], "answer": "Both temporary and permanent hardness"},
        {"question": "What is formed when hard water reacts with soap?", "urdu_question": "جب سخت پانی صابن کے ساتھ ردعمل کرتا ہے تو کیا بنتا ہے؟", "options": ["More lather", "A precipitate (scum)", "A clear solution", "Bubble formation"], "answer": "A precipitate (scum)"},
        {"question": "Adding slaked lime (Ca(OH)2) to remove temporary hardness is known as the:", "urdu_question": "عارضی سختی کو دور کرنے کے لیے بجھے ہوئے چونے (Ca(OH)2) کا اضافہ کس نام سے جانا جاتا ہے؟", "options": ["Boiling method", "Clark's method", "Distillation method", "Ion-exchange method"], "answer": "Clark's method"},
        {"question": "Water softening is important for industrial boilers to prevent the formation of:", "urdu_question": "صنعتی بوائلرز کے لیے پانی کو نرم کرنا کس چیز کی تشکیل کو روکنے کے لیے اہم ہے؟", "options": ["Steam", "Corrosion", "Scale", "Rust"], "answer": "Scale"},
        {"question": "Agricultural effluents, like fertilizers and pesticides, seep into groundwater through a process called:", "urdu_question": "زرعی فضلے، جیسے کھاد اور کیڑے مار ادویات، کس عمل کے ذریعے زمینی پانی میں رِستے ہیں؟", "options": ["Evaporation", "Filtration", "Leaching", "Condensation"], "answer": "Leaching"},
        {"question": "High nitrate contents in groundwater are mainly due to:", "urdu_question": "زمینی پانی میں نائٹریٹ کی زیادہ مقدار بنیادی طور پر کس وجہ سے ہے؟", "options": ["Natural deposits", "Industrial discharge", "Irrigation run-off from agricultural fields", "Rainfall"], "answer": "Irrigation run-off from agricultural fields"},
        {"question": "Run-off from agricultural land enters water bodies and causes rapid growth of:", "urdu_question": "زرعی زمین سے نکلنے والا بہاؤ آبی ذخائر میں داخل ہوتا ہے اور کس کی تیزی سے نشوونما کا سبب بنتا ہے؟", "options": ["Fish", "Weeds", "Algae", "Trees"], "answer": "Algae"},
        {"question": "When algae die in water, bacteria consume what for decomposition, leading to its depletion?", "urdu_question": "جب پانی میں الجی مر جاتی ہے تو بیکٹیریا کس چیز کو کھاتے ہیں، جس سے اس کی کمی واقع ہوتی ہے؟", "options": ["Carbon dioxide", "Oxygen", "Nitrogen", "Hydrogen"], "answer": "Oxygen"},
        {"question": "Industrial wastes often contain which type of substances that are harmful to aquatic life?", "urdu_question": "صنعتی فضلہ میں اکثر کس قسم کے مادے ہوتے ہیں جو آبی حیات کے لیے نقصان دہ ہیں؟", "options": ["Nutrients", "Non-toxic compounds", "Toxic chemicals", "Organic matter"], "answer": "Toxic chemicals"},
        {"question": "Household wastes that contribute to water pollution include:", "urdu_question": "گھریلو فضلہ جو پانی کی آلودگی میں حصہ ڈالتے ہیں، ان میں شامل ہیں:", "options": ["Pure water", "Cooking oil and detergents", "Sand", "Rocks"], "answer": "Cooking oil and detergents"},
        {"question": "The discharge of hot water from industries into rivers can cause:", "urdu_question": "صنعتوں سے گرم پانی کا ندیوں میں اخراج کس کا سبب بن سکتا ہے؟", "options": ["Increased oxygen levels", "Thermal pollution, harming aquatic life", "Improved water quality", "Cooling of the river"], "answer": "Thermal pollution, harming aquatic life"},
        {"question": "What is a common source of heavy metal pollution in water?", "urdu_question": "پانی میں بھاری دھاتوں کی آلودگی کا ایک عام ذریعہ کیا ہے؟", "options": ["Rainfall", "Natural minerals", "Industrial discharge from metal processing", "Atmospheric gases"], "answer": "Industrial discharge from metal processing"},
        {"question": "Pesticides used in agriculture can lead to the accumulation of toxic substances in the food chain, a process called:", "urdu_question": "زراعت میں استعمال ہونے والے کیڑے مار ادویات خوراک کی زنجیر میں زہریلے مادوں کے جمع ہونے کا سبب بن سکتی ہیں، اس عمل کو کیا کہتے ہیں؟", "options": ["Bioaccumulation", "Biodegradation", "Photosynthesis", "Evaporation"], "answer": "Bioaccumulation"},
        {"question": "What is the term for the excessive growth of algae due to nutrient enrichment in water bodies?", "urdu_question": "پانی کے ذخائر میں غذائی اجزاء کی بھرپور مقدار کی وجہ سے الجی کی بے تحاشا نشوونما کو کیا کہتے ہیں؟", "options": ["Erosion", "Sedimentation", "Eutrophication", "Desalination"], "answer": "Eutrophication"},
        {"question": "Cholera is a severe diarrheal disease caused by bacteria found in:", "urdu_question": "ہیضہ ایک شدید اسہال کی بیماری ہے جو کس میں پائے جانے والے بیکٹیریا کی وجہ سے ہوتی ہے؟", "options": ["Air", "Contaminated water or food", "Soil", "Animals"], "answer": "Contaminated water or food"},
        {"question": "Dysentery is an intestinal infection that causes severe diarrhea and is often spread through:", "urdu_question": "پیچش ایک آنتوں کا انفیکشن ہے جو شدید اسہال کا سبب بنتا ہے اور اکثر کس کے ذریعے پھیلتا ہے؟", "options": ["Direct contact", "Contaminated water", "Airborne particles", "Insects"], "answer": "Contaminated water"},
        {"question": "What is a waterborne microorganism (protozoa) that causes gastrointestinal illness including diarrhea and vomiting?", "urdu_question": "ایک پانی سے پیدا ہونے والا مائیکرو آرگنزم (پروٹوزوا) کیا ہے جو اسہال اور الٹی سمیت معدے کی بیماری کا سبب بنتا ہے؟", "options": ["E. coli", "Salmonella", "Cryptosporidium", "Giardia"], "answer": "Cryptosporidium"},
        {"question": "Fluorosis is a disease caused by the consumption of excess:", "urdu_question": "فلوروسس کس کی زیادہ مقدار کے استعمال سے ہونے والی بیماری ہے؟", "options": ["Chlorine", "Iron", "Fluoride", "Calcium"], "answer": "Fluoride"},
        {"question": "Hepatitis A and E can be transmitted by:", "urdu_question": "ہیپاٹائٹس A اور E کس کے ذریعے منتقل ہو سکتے ہیں؟", "options": ["Air droplets", "Contaminated water", "Mosquito bites", "Blood transfusion only"], "answer": "Contaminated water"},
        {"question": "Hookworm larvae enter the body often via the:", "urdu_question": "ہک ورم کے لاروا اکثر کس کے ذریعے جسم میں داخل ہوتے ہیں؟", "options": ["Mouth", "Nose", "Feet", "Eyes"], "answer": "Feet"},
        {"question": "Typhoid is a dangerous bacterial disease often spread by:", "urdu_question": "ٹائیفائیڈ ایک خطرناک بیکٹیریائی بیماری ہے جو اکثر کس کے ذریعے پھیلتی ہے؟", "options": ["Direct contact", "Contaminated water or food", "Animal bites", "Air pollution"], "answer": "Contaminated water or food"},
        {"question": "A key measure to prevent waterborne diseases is the provision of:", "urdu_question": "پانی سے پیدا ہونے والی بیماریوں کو روکنے کے لیے ایک اہم اقدام کس کی فراہمی ہے؟", "options": ["Soft drinks", "Safe water", "Packaged food", "Antibiotics"], "answer": "Safe water"},
        {"question": "Adequate sanitary disposal of what is crucial for preventing waterborne diseases?", "urdu_question": "پانی سے پیدا ہونے والی بیماریوں کو روکنے کے لیے کس چیز کا مناسب صفائی کے ساتھ نکاسی کرنا بہت ضروری ہے؟", "options": ["Rainwater", "Sewage", "Chemical waste", "Solid waste"], "answer": "Sewage"},
        {"question": "Strict control over the use of what is needed to prevent chemical contamination of water?", "urdu_question": "پانی کی کیمیائی آلودگی کو روکنے کے لیے کس چیز کے استعمال پر سخت کنٹرول کی ضرورت ہے؟", "options": ["Fertilizers", "Pesticides and other chemicals", "Natural elements", "Food additives"], "answer": "Pesticides and other chemicals"},
        {"question": "How are swimming pools commonly cleaned?", "urdu_question": "سوئمنگ پول عام طور پر کیسے صاف کیے جاتے ہیں؟", "options": ["By adding sand", "By boiling", "By chlorination process", "By filtration only"], "answer": "By chlorination process"},
        {"question": "Chlorine (Cl2) itself does not kill bacteria; rather, it dissociates in water to form:", "urdu_question": "کلورین (Cl2) خود بیکٹیریا کو نہیں مارتی؛ بلکہ یہ پانی میں تحلیل ہو کر کیا بناتی ہے؟", "options": ["Oxygen gas", "Hypochlorous acid (HOCl) and hydrochloric acid", "Sodium chloride", "Hydrogen peroxide"], "answer": "Hypochlorous acid (HOCl) and hydrochloric acid"},
        {"question": "Which two products from chlorine dissociation in water kill bacteria and microorganisms?", "urdu_question": "پانی میں کلورین کے تحلیل ہونے سے کون سے دو ماحصل بیکٹیریا اور مائیکرو آرگنزم کو مارتے ہیں؟", "options": ["Cl2 and H2O", "HOCl and OCl-", "HCl and NaCl", "H2 and O2"], "answer": "HOCl and OCl-"},
        {"question": "Water is a universal solvent due to its polarity and what other property?", "urdu_question": "پانی اپنی پولرٹی اور کون سی دوسری خاصیت کی وجہ سے ایک عالمی محلول ہے؟", "options": ["Low density", "High freezing point", "Hydrogen bonding ability", "Non-reactivity"], "answer": "Hydrogen bonding ability"},
        {"question": "The presence of dissolved salts makes seawater unfit for which purposes?", "urdu_question": "گھلے ہوئے نمکیات کی موجودگی سمندری پانی کو کن مقاصد کے لیے ناقابل استعمال بناتی ہے؟", "options": ["Recreational only", "Drinking and agricultural purposes", "Industrial cooling", "Power generation"], "answer": "Drinking and agricultural purposes"},
        {"question": "What is the common term for the maximum density of water at 4°C?", "urdu_question": "4°C پر پانی کی زیادہ سے زیادہ کثافت کے لیے عام اصطلاح کیا ہے؟", "options": ["Boiling point", "Freezing point", "Anomalous expansion", "Density anomaly"], "answer": "Density anomaly"},
        {"question": "Which type of waterborne disease specifically targets the liver?", "urdu_question": "پانی سے پیدا ہونے والی کون سی بیماری خاص طور پر جگر کو متاثر کرتی ہے؟", "options": ["Cholera", "Typhoid", "Dysentery", "Hepatitis"], "answer": "Hepatitis"},
        {"question": "Water's high specific heat capacity helps regulate Earth's temperature by:", "urdu_question": "پانی کی زیادہ مخصوص حرارتی گنجائش زمین کے درجہ حرارت کو کیسے منظم کرنے میں مدد کرتی ہے؟", "options": ["Reflecting sunlight", "Absorbing and releasing large amounts of heat slowly", "Increasing evaporation", "Reducing cloud formation"], "answer": "Absorbing and releasing large amounts of heat slowly"},
        {"question": "What kind of reaction occurs when chlorine is added to water in swimming pools?", "urdu_question": "سوئمنگ پولز میں کلورین شامل کرنے پر کس قسم کا ردعمل ہوتا ہے؟", "options": ["Acid-base reaction", "Decomposition", "Dissociation and ionization", "Precipitation"], "answer": "Dissociation and ionization"},
        {"question": "Contaminated water can lead to what kind of health issues?", "urdu_question": "آلودہ پانی کس قسم کے صحت کے مسائل کا باعث بن سکتا ہے؟", "options": ["Only skin rashes", "Only respiratory problems", "Various waterborne diseases", "Only allergic reactions"], "answer": "Various waterborne diseases"},
    ];

    // --- Variables de Estado ---
    let userName = "";
    let phoneNumber = "";
    let currentQuestions = [];
    let currentQuestionIndex = 0;
    let score = 0;
    let correctAnswersCount = 0;
    let incorrectAnswersCount = 0;
    const pointsPerQuestion = 5;
    let totalPossibleScore = 0;
    let timerId = null;

    // --- Referencias a Elementos del DOM ---
    const loginScreen = document.querySelector("#login-screen");
    const quizScreen = document.querySelector("#quiz-screen");
    const nameEntry = document.querySelector("#name-entry");
    const phoneEntry = document.querySelector("#phone-entry");
    const startQuizBtn = document.querySelector("#start-quiz-btn");

    const welcomeMessage = document.querySelector("#welcome-message");
    const progressLabel = document.querySelector("#progress-label");
    const scoreLabel = document.querySelector("#score-label");
    const questionEng = document.querySelector("#question-eng");
    const questionUrdu = document.querySelector("#question-urdu");
    const optionsContainer = document.querySelector("#options-container");
    const optionButtons = optionsContainer.querySelectorAll(".option-btn");
    const feedbackLabel = document.querySelector("#feedback-label");

    const resultsModal = document.querySelector("#results-modal");
    const resultsTitle = document.querySelector("#results-title");
    const resultsText = document.querySelector("#results-text");
    const restartQuizBtn = document.querySelector("#restart-quiz-btn");
    
    const recordModal = document.querySelector("#record-modal");
    const viewRecordBtn = document.querySelector("#view-record-btn");
    const closeRecordModalBtn = document.querySelector("#close-record-modal");
    const printRecordBtn = document.querySelector("#print-record-btn");

    // --- Funciones ---
    function shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
    }

    function startQuiz() {
        userName = nameEntry.value.trim();
        phoneNumber = phoneEntry.value.trim();

        if (!userName || !phoneNumber) {
            alert("Please enter both your name and phone number.");
            return;
        }
        
        currentQuestionIndex = 0;
        score = 0;
        correctAnswersCount = 0;
        incorrectAnswersCount = 0;
        
        let allQuestions = [...questions_data];
        shuffleArray(allQuestions);
        currentQuestions = allQuestions.slice(0, 60);
        totalPossibleScore = currentQuestions.length * pointsPerQuestion;

        welcomeMessage.textContent = `Welcome, ${userName}!`;
        loginScreen.classList.add("hidden");
        quizScreen.classList.remove("hidden");

        displayQuestion();
    }
    
    function displayQuestion() {
        clearTimeout(timerId);
        feedbackLabel.textContent = "";
        optionButtons.forEach(btn => {
            btn.disabled = false;
            btn.className = "option-btn";
        });
        
        if (currentQuestionIndex < currentQuestions.length) {
            const qData = currentQuestions[currentQuestionIndex];
            
            progressLabel.textContent = `Question: ${currentQuestionIndex + 1} / ${currentQuestions.length}`;
            scoreLabel.textContent = `Score: ${score}`;
            questionEng.textContent = qData.question;
            questionUrdu.textContent = qData.urdu_question;

            let options = [...qData.options];
            shuffleArray(options);

            optionButtons.forEach((button, index) => {
                button.textContent = options[index];
            });
        } else {
            showFinalResults();
        }
    }
    
    function checkAnswer(selectedButton) {
        optionButtons.forEach(btn => btn.disabled = true);
        
        const selectedAnswer = selectedButton.textContent;
        const correctAnswer = currentQuestions[currentQuestionIndex].answer;
        
        if (selectedAnswer === correctAnswer) {
            score += pointsPerQuestion;
            correctAnswersCount++;
            selectedButton.classList.add("correct");
            feedbackLabel.textContent = "Correct!";
            feedbackLabel.classList.add("correct");
        } else {
            incorrectAnswersCount++;
            selectedButton.classList.add("wrong");
            feedbackLabel.textContent = `Wrong! The correct answer was: ${correctAnswer}`;
            feedbackLabel.classList.add("wrong");
            
            optionButtons.forEach(btn => {
                if (btn.textContent === correctAnswer) {
                    btn.classList.add("correct");
                }
            });
        }

        scoreLabel.textContent = `Score: ${score}`;
        
        timerId = setTimeout(nextQuestion, 4000);
    }

    function nextQuestion() {
        currentQuestionIndex++;
        displayQuestion();
    }
    
    function showFinalResults() {
        const percentageScore = totalPossibleScore > 0 ? (score / totalPossibleScore) * 100 : 0;
        
        resultsTitle.textContent = `Quiz Complete, ${userName}!`;
        resultsText.innerHTML = `
            Your Final Score: ${score} / ${totalPossibleScore}<br>
            Percentage Score: ${percentageScore.toFixed(2)}%<br>
            تمام سوالات مکمل ہو چکے ہیں! آپ کا ریکارڈ محفوظ کر لیا گیا ہے۔
        `;
        resultsModal.classList.remove("hidden");
    }

    function showRecordWindow() {
        const percentageScore = totalPossibleScore > 0 ? (score / totalPossibleScore) * 100 : 0;
        document.querySelector("#record-name").textContent = `Player Name: ${userName}`;
        document.querySelector("#record-phone").textContent = `Phone Number: ${phoneNumber}`;
        document.querySelector("#record-attempted").textContent = `Questions Attempted: ${currentQuestionIndex}`;
        document.querySelector("#record-correct").textContent = `Correct Answers: ${correctAnswersCount}`;
        document.querySelector("#record-incorrect").textContent = `Incorrect Answers: ${incorrectAnswersCount}`;
        document.querySelector("#record-score").textContent = `Current Score: ${score} / ${totalPossibleScore}`;
        document.querySelector("#record-percentage").textContent = `Percentage Score: ${percentageScore.toFixed(2)}%`;

        recordModal.classList.remove("hidden");
    }

    function printRecord() {
        const percentage = totalPossibleScore > 0 ? (score / totalPossibleScore) * 100 : 0;
        const fileContent = `
--- Player Quiz Record ---
Player Name: ${userName}
Phone Number: ${phoneNumber}
Questions Attempted: ${currentQuestionIndex}
Correct Answers: ${correctAnswersCount}
Incorrect Answers: ${incorrectAnswersCount}
Current Score: ${score} / ${totalPossibleScore}
Percentage Score: ${percentage.toFixed(2)}%
--------------------------
        `;
        
        const blob = new Blob([fileContent], { type: 'text/plain;charset=utf-8' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = 'player_record.txt';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(link.href);
        alert("Player record saved to 'player_record.txt'. You can now open this file and print it.");
    }

    function returnToLogin() {
        resultsModal.classList.add("hidden");
        quizScreen.classList.add("hidden");
        loginScreen.classList.remove("hidden");

        nameEntry.value = "";
        phoneEntry.value = "";
    }

    // --- Asignación de Eventos ---
    startQuizBtn.addEventListener("click", startQuiz);
    restartQuizBtn.addEventListener("click", returnToLogin);
    viewRecordBtn.addEventListener("click", showRecordWindow);
    closeRecordModalBtn.addEventListener("click", () => recordModal.classList.add("hidden"));
    printRecordBtn.addEventListener("click", printRecord);

    // Asignación de evento para los botones de opción
    optionsContainer.addEventListener("click", (event) => {
        if (event.target.matches(".option-btn") && !event.target.disabled) {
            checkAnswer(event.target);
        }
    });
});