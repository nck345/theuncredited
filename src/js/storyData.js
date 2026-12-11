const STORY_CARDS={
	bombed_london:{id:'bombed_london',type:'setting',name:'Bombed London',image:'assets/images/backgrounds/Bombed London.png',desc:'London during the Blitz. The air is fraught with smoke and danger.'},
	bcura_lab:{id:'bcura_lab',type:'setting',name:'BCURA Lab',image:'assets/images/backgrounds/BCURA Lab.png',desc:'British Coal Utilisation Research Association laboratory.'},
	london_lab:{id:'london_lab',type:'setting',name:'London Lab',image:'assets/images/backgrounds/London Lab.png',desc:'Wartime and early physical chemistry laboratory in London.'},
	paris_station:{id:'paris_station',type:'setting',name:'Paris Station',image:'assets/images/backgrounds/Paris train station (without people).png',desc:'Gare de Paris. Arrival hub of steam trains and fresh beginnings.'},
	paris_lab:{id:'paris_lab',type:'setting',name:'Paris Lab',image:'assets/images/backgrounds/Paris Lab (Laboratoire Central).png',desc:'Laboratoire Central des Services Chimiques de l’État in Paris with broad experimentation bench.'},
	randall_office:{id:'randall_office',type:'setting',name:"Randall's Office",image:'assets/images/backgrounds/Randalls_office.svg',desc:'Director John Randall’s office at King’s College London.'},
	common_room:{id:'common_room',type:'setting',name:'Common Room',image:'assets/images/backgrounds/Common_room_male_only.svg',desc:'King’s College Senior Common Room, restricted to male staff.'},
	basement_room:{id:'basement_room',type:'setting',name:'Basement Room',image:'assets/images/backgrounds/Basement_room.svg',desc:'The dim underground research room where Rosalind worked.'},
	basement_lab:{id:'basement_lab',type:'setting',name:'Basement Lab',image:'assets/images/backgrounds/Basement lab.png',desc:'The subterranean X-ray biophysics laboratory at King’s College.'},
	darkroom:{id:'darkroom',type:'setting',name:'Darkroom',image:'assets/images/backgrounds/Darkroom_basement_lab.svg',desc:'Chemical darkroom used to develop high-resolution X-ray films.'},
	kings_college:{id:'kings_college',type:'setting',name:"King's College",image:'assets/images/backgrounds/Kings_college.svg',desc:'Main quadrangle and laboratory corridors of King’s College London.'},
	cavendish_lab:{id:'cavendish_lab',type:'setting',name:'Cavendish Lab',image:'assets/images/backgrounds/Cambridge_lab.svg',desc:'The historic Cavendish Laboratory at Cambridge University.'},
	nature_publisher:{id:'nature_publisher',type:'setting',name:'Nature Publisher',image:'assets/images/backgrounds/Cambridge_lab.svg',desc:'Editorial headquarters of Nature scientific journal in London.'},
	rosalind:{id:'rosalind',type:'character',name:'Rosalind Franklin',image:'assets/images/characters/rosalindfranklin.png',desc:'Brilliant physical chemist and crystallographer.'},
	rosalind_chemist:{id:'rosalind_chemist',type:'character',name:'Rosalind Franklin',image:'assets/images/characters/rosalindfranklin_chemist.png',desc:'Rosalind in her laboratory coat at King’s College.'},
	soldiers:{id:'soldiers',type:'character',name:'Soldiers',image:'assets/images/characters/soldiers.png',desc:'Wartime personnel needing reliable protection against poison gas.'},
	adrienne_weill:{id:'adrienne_weill',type:'character',name:'Adrienne Weill',image:'assets/images/characters/Adrienne Weill.png',desc:'French physicist, student of Marie Curie, and mentor to Rosalind.'},
	jacques_mering:{id:'jacques_mering',type:'character',name:'Jacques Mering',image:'assets/images/characters/Jacques Mering.png',desc:'X-ray diffraction expert who trained Rosalind in Paris.'},
	male_scientists:{id:'male_scientists',type:'character',name:'Scientists',image:'assets/images/characters/malescientist.png',desc:'Colleague scientists researching materials and structures.'},
	colleagues:{id:'colleagues',type:'character',name:'Other Colleagues',image:'assets/images/characters/malescientist.png',desc:'Senior male colleagues and faculty members at King’s College.'},
	john_randall:{id:'john_randall',type:'character',name:'Randall',image:'assets/images/characters/John Randall.png',desc:'Director John Randall of King’s College biophysics unit.'},
	maurice_wilkins:{id:'maurice_wilkins',type:'character',name:'Wilkins',image:'assets/images/characters/Maurice Wikins.png',desc:'Deputy director Maurice Wilkins studying nucleic acids.'},
	raymond_gosling:{id:'raymond_gosling',type:'character',name:'Gosling',image:'assets/images/characters/Raymond Gosling.png',desc:'Raymond Gosling, PhD student collaborating closely with Franklin.'},
	james_watson:{id:'james_watson',type:'character',name:'Watson',image:'assets/images/characters/James Watson.png',desc:'James Watson, American biologist at Cavendish Laboratory.'},
	francis_crick:{id:'francis_crick',type:'character',name:'Crick',image:'assets/images/characters/Francis Crick.png',desc:'Francis Crick, British molecular biologist at Cambridge.'},
	max_perutz:{id:'max_perutz',type:'character',name:'Max Perutz',image:'assets/images/characters/Max Perutz.png',desc:'Max Perutz, MRC biophysics committee member.'},
	helium_cylinder:{id:'helium_cylinder',type:'item',name:'Helium cylinder',image:'assets/images/items/helium gas.png',desc:'Gas cylinder used to measure micropore volume in coal.'},
	coal_sample:{id:'coal_sample',type:'item',name:'Coal sample',image:'assets/images/items/coal sample.png',desc:'Various carbon specimens tested for density and porosity.'},
	pore_structure:{id:'pore_structure',type:'item',name:'Pore structure',image:'assets/images/items/carbon pore structure.png',desc:'Network of microscopic pores discovered inside coal.'},
	gas_mask:{id:'gas_mask',type:'item',name:'Gas mask',image:'assets/images/items/gas mask.png',desc:'Military respirator needing high-performance carbon filters.'},
	sealed_letter:{id:'sealed_letter',type:'item',name:'Letter',image:'assets/images/items/sealed letter.png',desc:'Letter for recommendation, correspondence, or reflection.'},
	baggage:{id:'baggage',type:'item',name:'Suitcase',image:'assets/images/items/lunch tin.png',desc:'Suitcase packed for journeys to France, King\'s College, and Birkbeck.'},
	xray_beam:{id:'xray_beam',type:'item',name:'X-ray beam',image:'assets/images/items/x-ray souorce.png',desc:'Finely collimated beam of X-rays for diffraction study.'},
	amorphous_carbon:{id:'amorphous_carbon',type:'item',name:'Amorphous carbon sample',image:'assets/images/items/amorphous carbon.png',desc:'Disordered, non-crystalline carbon whose structure baffled chemists.'},
	film:{id:'film',type:'item',name:'Film',image:'assets/images/items/x-ray diffraction film.png',desc:'Photographic film recording scattered X-ray diffraction patterns.'},
	math_models:{id:'math_models',type:'item',name:'Maths',image:'assets/images/items/mathematical models.png',desc:'Mathematical models and Fourier calculations mapping atomic structure.'},
	carbon_chart:{id:'carbon_chart',type:'item',name:'Carbon classification',image:'assets/images/items/carbon type chart.png',desc:'Proof of graphitizing vs. non-graphitizing carbon classification.'},
	lunch:{id:'lunch',type:'item',name:'Lunch',image:'assets/images/items/Lunch.png',desc:'Lunch tin or plate representing daily laboratory life.'},
	desk:{id:'desk',type:'item',name:'Desk',image:'assets/images/items/lab workstation desk.png',desc:'Rosalind’s wooden laboratory and writing workstation desk.'},
	assignment_letter:{id:'assignment_letter',type:'item',name:'Assignment letter',image:'assets/images/items/Assignment Letter.png',desc:'Director Randall’s letter giving Franklin leadership of DNA work.'},
	dna_fibers:{id:'dna_fibers',type:'item',name:'DNA samples',image:'assets/images/items/DNA Fibers.png',desc:'Pure, delicate sodium thymonucleate DNA specimen fibers.'},
	xray_camera:{id:'xray_camera',type:'item',name:'X-ray camera',image:'assets/images/items/x-ray camera.png',desc:'Micro-focus X-ray camera equipped with collimator and film holder.'},
	dry_chamber:{id:'dry_chamber',type:'item',name:'Dry chamber',image:'assets/images/items/dry_chamber.svg',desc:'Desiccator chamber with low humidity producing crystalline Form A DNA.'},
	humid_chamber:{id:'humid_chamber',type:'item',name:'Humid chamber',image:'assets/images/items/humid_chamber.svg',desc:'Chamber maintaining controlled humidity (>90% RH) for helical Form B DNA.'},
	form_a:{id:'form_a',type:'item',name:'Form A film',image:'assets/images/items/form_a.svg',desc:'Diffraction pattern of crystalline, unhydrated DNA (Form A).'},
	form_b:{id:'form_b',type:'item',name:'Form B film',image:'assets/images/items/form_b.svg',desc:'Diffraction pattern showing hydrated paracrystalline helix (Form B / Photo 51).'},
	stopwatch:{id:'stopwatch',type:'item',name:'Stopwatch',image:'assets/images/items/Stopwatch.png',desc:'Precision timer for continuous 62-hour X-ray exposures.'},
	photo_51:{id:'photo_51',type:'item',name:'Photo 51',image:'assets/images/items/form_b.svg',desc:'The celebrated X-ray diffraction photograph proving the double helix.'},
	notebook:{id:'notebook',type:'item',name:'Notebook',image:'assets/images/items/Notebook.png',desc:'Franklin’s experimental notebook with measurements and proofs.'},
	research_report:{id:'research_report',type:'item',name:'MRC Report',image:'assets/images/items/Assignment Letter.png',desc:'Confidential MRC biophysics report containing Franklin’s quantitative data and C2 monoclinic symmetry.'},
	double_helix_model:{id:'double_helix_model',type:'item',name:'Double Helix Model',image:'assets/images/items/3-chain helix.png',desc:'The completed antiparallel double helical DNA structure model.'},
	papers:{id:'papers',type:'item',name:'Nature Papers',image:'assets/images/items/Paper.png',desc:'Historical April 25, 1953 Nature publication featuring the three DNA papers.'}
};

const exactMatch=(s,chars,items,reqSetting,reqChars,reqItems)=>{
	if(!s) return false;
	if(reqSetting!==undefined){
		if(Array.isArray(reqSetting)){
			if(!reqSetting.includes(s)) return false;
		}else if(reqSetting!==null){
			if(s!==reqSetting) return false;
		}
	}
	if(chars.length!==reqChars.length) return false;
	for(let i=0;i<reqChars.length;++i) if(!chars.includes(reqChars[i])) return false;
	if(items.length!==reqItems.length) return false;
	for(let i=0;i<reqItems.length;++i) if(!items.includes(reqItems[i])) return false;
	return true;
};

const CHAPTERS_DATA=[
	{
		id:'ch3',
		chapterNum:3,
		title:'Chapter 3: The Coal Masks and the X-ray (1947–1950)',
		bgm:'wartime',
		openingCutscene:{
			title:'Chapter 3: The Coal Masks and the X-ray (1942–1950)',
			subtitle:'Wartime London to Paris',
			narration:'Britain, 1942. Rosalind Franklin joins BCURA to investigate coal. It looks solid, yet gases can enter the tiny spaces within it.\n\n"What is happening inside?" she wonders.\n\nHer search for an answer will take her from wartime Britain to the laboratories of Paris.',
			sound:'projector_loop'
		},
		acts:[
			{
				id:'act3_1',
				chapterId:'ch3',
				actNumber:'3.1',
				title:'Rosalind Creates Gas Mask Filters',
				goal:'Rosalind creates gas mask filters!',
				summaryHint:"Start with the soldiers and their gas masks. Then help Rosalind study coal with helium before returning to the question of protection.",
				bgm:'wartime',
				framesCount:3,
				availableCards:['bombed_london','bcura_lab','rosalind','soldiers','helium_cylinder','coal_sample','pore_structure','gas_mask'],
				hint:"Start with the soldiers and their gas masks. Then help Rosalind study coal with helium before returning to the question of protection.",
				fullIntroText:"During the war, people needed protection from dangerous gases.\nRosalind began studying coal at a research organization called BCURA. She wanted to understand the tiny spaces hidden inside it.",
				introText:"During the war, people needed protection from dangerous gases. Rosalind began studying coal at a research organization called BCURA. She wanted to understand the tiny spaces hidden inside it.",
				frames:[
					{
						check:(s,chars,items)=>exactMatch(s,chars,items,'bombed_london',['soldiers'],['gas_mask']),
						solution:{setting:'bombed_london',characters:['soldiers'],items:['gas_mask']},
						shortOutcome:'Wartime gas masks needed',
						title:'During the war, soldiers needed gas masks to protect them from dangerous gases.',
						anim:'assets/images/animations/C3_1_Fail_01_Soldiers_Filterless_Mask_Coughing.gif',
						animScale:0.78,
						animStyle:'margin-bottom:-4%;',
						sound:'bomb_explosion'
					},
					{
						check:(s,chars,items,frame)=>exactMatch(s,chars,items,'bcura_lab',['rosalind'],['coal_sample','helium_cylinder'])&&(frame?.gasLabSolved||false),
						solution:{setting:'bcura_lab',characters:['rosalind'],items:['coal_sample','helium_cylinder']},
						shortOutcome:'Helium study of coal',
						title:'In her laboratory, Rosalind used helium to study coal. Hidden inside it were tiny spaces, too small to see.',
						dialogue:{speaker:'Rosalind',text:'So, there’s more to coal than meets the eye',avatar:'assets/images/characters/rosalindfranklin.png'},
						anim:'assets/images/animations/C3_1_Panel_2_Helium_Micropore_Testing_transparent.webm',
						animScale:1.12,
						animOffsetX:'6.5%',
						sound:'bubbling',
						triggerGasLab:true
					},
					{
						check:(s,chars,items)=>exactMatch(s,chars,items,'bombed_london',['soldiers'],['gas_mask','pore_structure']),
						solution:{setting:'bombed_london',characters:['soldiers'],items:['gas_mask','pore_structure']},
						shortOutcome:'Safe breathing with filters',
						title:'Those tiny spaces gave scientists clues about how gases move through materials used in filters. Now, soldiers could breathe safely!',
						anim:'assets/images/animations/soldier_gas_mask_salute.gif',
						animScale:0.70,
						animStyle:'margin-bottom:-2%;',
						sound:'goal_success'
					}
				],
				fails:[
					{
						check:(s,chars)=>s==='bombed_london'&&chars.includes('rosalind'),
						text:'Rosalind seeks cover because she cannot do lab tests on the street.',
						anim:'assets/images/animations/C3_1_Fail_02_Rosalind_Ducking_Air_Raid.gif',
						animScale:0.90,
						sound:'fail_thud'
					},
					{
						check:(s,chars,items)=>s==='bcura_lab'&&chars.includes('soldiers')&&items.includes('helium_cylinder'),
						text:'Soldiers look at the gas cylinder with question marks because they lack testing equipment.',
						anim:'assets/images/animations/C3_1_Fail_03_Soldiers_Confused_Helium_Tank.gif',
						animScale:0.82,
						sound:'wood_thud'
					},
					{
						check:(s,chars,items)=>s==='bcura_lab'&&chars.includes('rosalind')&&items.includes('coal_sample')&&!items.includes('helium_cylinder'),
						text:'Rosalind inspects the plain coal sample but cannot measure micro-holes without gas flow.',
						anim:'assets/images/animations/C3_1_Fail_04_Rosalind_Wrong_Coal_Inspection.gif',
						animScale:0.94,
						sound:'fail_thud'
					},
					{
						check:(s,chars,items)=>s==='bombed_london'&&chars.includes('soldiers')&&items.includes('coal_sample'),
						text:'Soldiers try to hold raw black coal to their faces and get dirty with soot while fumes still leak through.',
						anim:'assets/images/animations/C3_1_Fail_05_Soldiers_Coal_On_Face_Coughing.gif',
						animScale:0.78,
						sound:'fail_thud'
					}
				]
			},
			{
				id:'act3_2',
				chapterId:'ch3',
				actNumber:'3.2',
				title:'Rosalind Moves to Paris',
				goal:'Rosalind moves to Paris!',
				summaryHint:"Rosalind needs a connection before she can travel. Begin with her letter to Adrienne, then follow her journey to Paris.",
				bgm:'paris',
				framesCount:4,
				availableCards:['london_lab','paris_station','paris_lab','rosalind','adrienne_weill','jacques_mering','sealed_letter','baggage'],
				hint:"Rosalind needs a connection before she can travel. Begin with her letter to Adrienne, then follow her journey to Paris.",
				fullIntroText:"After years of studying coal, Rosalind was ready for a new challenge.\nBut where would her next question take her?",
				introText:"After years of studying coal, Rosalind was ready for a new challenge. But where would her next question take her?",
				frames:[
					{
						check:(s,chars,items)=>exactMatch(s,chars,items,'london_lab',['rosalind'],['sealed_letter'])||exactMatch(s,chars,items,'london_lab',['rosalind','adrienne_weill'],['sealed_letter']),
						solution:{setting:'london_lab',characters:['rosalind'],items:['sealed_letter']},
						shortOutcome:'Letter to Adrienne',
						title:'Rosalind picked up her pen and wrote to her friend Adrienne, hoping to find a new place to do research.',
						anim:'assets/images/animations/C3_2_Rosalind_Writes_Letter_ACTION_TRANSPARENT.gif',
						animScale:1.06,
						sound:'pencil_writing'
					},
					{
						check:(s,chars,items)=>exactMatch(s,chars,items,'london_lab',['adrienne_weill'],['sealed_letter'])||exactMatch(s,chars,items,'london_lab',['adrienne_weill','jacques_mering'],['sealed_letter']),
						solution:{setting:'london_lab',characters:['adrienne_weill'],items:['sealed_letter']},
						shortOutcome:'Recommendation from Adrienne',
						title:'Adrienne thought of just the right person: Jacques Mering, a scientist with a laboratory in Paris.',
						dialogue:{speaker:'Adrienne',text:'I think I know someone who could help',avatar:'assets/images/characters/Adrienne Weill.png'},
						anim:'assets/images/animations/adrienne_stamps_and_hands_letter.gif',
						animScale:0.85,
						animStyle:'margin-bottom:-10%;',
						sound:'paper_slide'
					},
					{
						check:(s,chars,items)=>exactMatch(s,chars,items,'paris_station',['rosalind'],['baggage']),
						solution:{setting:'paris_station',characters:['rosalind'],items:['baggage']},
						shortOutcome:'Arrival in Paris',
						title:'With her bags packed, Rosalind arrived in Paris. A new city and a new adventure were waiting for her.',
						anim:'assets/images/animations/C3_2_Panel_3_Arrival_in_Paris_transparent.webm',
						animScale:1.82,
						animOffsetX:'17%',
						animStyle:'margin-bottom:2%;',
						sound:'train_whistle'
					},
					{
						check:(s,chars,items)=>exactMatch(s,chars,items,'paris_lab',['rosalind','jacques_mering'],[]),
						solution:{setting:'paris_lab',characters:['rosalind','jacques_mering'],items:[]},
						shortOutcome:'Welcomed by Mering',
						title:'Mering welcomed Rosalind into his laboratory and showed her how X-rays could reveal hidden structures.',
						anim:'assets/images/animations/C3_2_Rosalind_Handshake_Colleague_ACTION_TRANSPARENT.gif',
						animScale:1.48,
						animStyle:'margin-bottom:-20%;',
						sound:'goal_success'
					}
				],
				fails:[
					{
						check:(s,chars,items,fIdx,fState)=>chars.includes('rosalind')&&chars.includes('jacques_mering')&&(fIdx<3||(!fState||!fState[0]?.isCorrect||!fState[1]?.isCorrect)),
						text:'Rosalind and Mering walk past each other as strangers because they have not yet been introduced.',
						sound:'wood_thud'
					},
					{
						check:(s,chars,items,fIdx,fState)=>s==='paris_station'&&chars.includes('rosalind')&&(fIdx===0||(!fState||!fState[0]?.isCorrect)),
						text:'Rosalind wanders around Paris alone because she has no laboratory appointment.',
						sound:'fail_thud'
					},
					{
						check:(s,chars,items)=>chars.includes('jacques_mering')&&chars.includes('rosalind')&&items.includes('sealed_letter')&&!chars.includes('adrienne_weill'),
						text:'Mering stares at a blank paper because he does not know who Rosalind is.',
						sound:'fail_thud'
					},
					{
						check:(s,chars)=>s==='paris_station'&&chars.includes('adrienne_weill'),
						text:'Adrienne Weill waits on the train platform alone.',
						sound:'wood_thud'
					}
				]
			},
			{
				id:'act3_3',
				chapterId:'ch3',
				actNumber:'3.3',
				title:'Rosalind Classifies Carbon into Graphitizing and Non-graphitizing Carbon',
				goal:'Rosalind classifies carbon into Graphitizing and Non-graphitizing carbon!',
				summaryHint:"First, look at the mysterious carbon sample. Then use X-rays and film to collect a pattern, and help Rosalind study it with her calculations.",
				bgm:'tension',
				framesCount:3,
				availableCards:['paris_lab','rosalind','male_scientists','xray_beam','amorphous_carbon','film','math_models'],
				hint:"First, look at the mysterious carbon sample. Then use X-rays and film to collect a pattern, and help Rosalind study it with her calculations.",
				fullIntroText:"In Paris, Rosalind began studying carbon in a new way.\nThe samples looked ordinary from the outside, but what might their hidden structures reveal?",
				introText:"In Paris, Rosalind began studying carbon in a new way. The samples looked ordinary from the outside, but what might their hidden structures reveal?",
				frames:[
					{
						check:(s,chars,items)=>exactMatch(s,chars,items,'paris_lab',['male_scientists'],['amorphous_carbon']),
						solution:{setting:'paris_lab',characters:['male_scientists'],items:['amorphous_carbon']},
						shortOutcome:'Mysterious carbon samples',
						title:'The scientists studied their carbon samples, but their hidden structures remained a mystery.',
						anim:'assets/images/animations/C3_3_Scientists_Confused_Discussion_ACTION_TRANSPARENT.gif',
						animScale:1.80,
						animStyle:'margin-bottom:-24%;',
						sound:'wood_thud'
					},
					{
						check:(s,chars,items,frame)=>exactMatch(s,chars,items,'paris_lab',['rosalind'],['xray_beam','amorphous_carbon','film'])&&(frame?.xraySolved||false),
						solution:{setting:'paris_lab',characters:['rosalind'],items:['xray_beam','amorphous_carbon','film']},
						shortOutcome:'X-ray pattern on film',
						title:'Rosalind sent X-rays through a sample. A pattern appeared on the film, leaving a trail of tiny clues.',
						anim:'assets/images/animations/C3_3_Rosalind_Adjusts_Xray_Equipment_ACTION_TRANSPARENT.gif',
						animScale:1.45,
						animStyle:'margin-bottom:-18%;',
						sound:'xray_machine',
						triggerXrayDial:true
					},
					{
						check:(s,chars,items)=>exactMatch(s,chars,items,'paris_lab',['rosalind'],['film','math_models']),
						solution:{setting:'paris_lab',characters:['rosalind'],items:['film','math_models']},
						shortOutcome:'Different carbon structures',
						title:'Rosalind studied the patterns and found that different kinds of carbon had different structures.',
						anim:'assets/images/animations/rosalind_fourier_writing.gif',
						animScale:0.82,
						animStyle:'margin-bottom:-4%;',
						sound:'goal_success'
					}
				],
				fails:[
					{
						check:(s,chars,items)=>chars.includes('rosalind')&&items.includes('film')&&!items.includes('math_models')&&!items.includes('xray_beam'),
						text:'Rosalind looks at the blurry film spots because without math calculations, she cannot prove the atomic pattern.',
						sound:'fail_thud'
					},
					{
						check:(s,chars,items)=>chars.includes('male_scientists')&&items.includes('xray_beam')&&items.includes('amorphous_carbon'),
						text:'The scientists adjust the beam but nothing happens.',
						sound:'fail_thud'
					},
					{
						check:(s,chars,items)=>chars.includes('rosalind')&&items.includes('math_models')&&items.includes('amorphous_carbon')&&!items.includes('film'),
						text:'Rosalind holds a pen and is ready to calculate but she has no diffraction data to work with.',
						sound:'fail_thud'
					},
					{
						check:(s,chars,items)=>chars.includes('male_scientists')&&items.includes('film')&&items.includes('math_models'),
						text:'The scientists look at the complicated formulas with question marks over their heads.',
						sound:'wood_thud'
					}
				]
			},
			{
				id:'act3_4',
				chapterId:'ch3',
				actNumber:'3.4',
				title:"Rosalind's Philosophy of Science",
				goal:"Rosalind's belief!",
				summaryHint:"Find Rosalind at her desk. Then give her a letter so she can share her thoughts with her father.",
				bgm:'paris',
				framesCount:2,
				availableCards:['paris_lab','rosalind','desk','sealed_letter'],
				hint:"Find Rosalind at her desk. Then give her a letter so she can share her thoughts with her father.",
				fullIntroText:"Science was full of questions, and Rosalind knew that finding answers took time.\nOne day, she sat down to write a letter to her father, sharing her thoughts about science and what she believed.",
				introText:"Science was full of questions, and Rosalind knew that finding answers took time. One day, she sat down to write a letter to her father, sharing her thoughts about science and what she believed.",
				frames:[
					{
						check:(s,chars,items)=>exactMatch(s,chars,items,'paris_lab',['rosalind'],['desk']),
						solution:{setting:'paris_lab',characters:['rosalind'],items:['desk']},
						shortOutcome:'Contemplation at desk',
						title:'At her desk, Rosalind thought quietly about science and all the questions she still wanted to answer.',
						anim:'assets/images/animations/C3_4_Rosalind_Contemplation_Desk.gif',
						animScale:1.05,
						animStyle:'margin-bottom:-2%;',
						sound:'wood_thud'
					},
					{
						check:(s,chars,items)=>exactMatch(s,chars,items,'paris_lab',['rosalind'],['desk','sealed_letter'])||exactMatch(s,chars,items,'paris_lab',['rosalind'],['sealed_letter']),
						solution:{setting:'paris_lab',characters:['rosalind'],items:['desk','sealed_letter']},
						shortOutcome:'Worldview letter to father',
						title:'She wrote a letter to her father, sharing her belief that doing our best could bring us closer to understanding.',
						anim:'assets/images/animations/C3_4_Rosalind_Reflective_Writing_Preview.gif',
						animScale:1.05,
						animStyle:'margin-bottom:-2%;',
						sound:'goal_success'
					}
				],
				fails:[
					{
						check:(s,chars,items)=>chars.includes('rosalind')&&items.includes('sealed_letter')&&!items.includes('desk')&&s!=='paris_lab',
						text:'Rosalind looks for a quiet desk before putting her thoughts onto paper.',
						sound:'wood_thud'
					}
				]
			}
		]
	},
	{
		id:'ch4',
		chapterNum:4,
		title:'Chapter 4: DNA & Photo 51 (1951–1953)',
		bgm:'mysterious',
		openingCutscene:{
			title:'Chapter 4: DNA & Photo 51 (1951–1953)',
			subtitle:"King's College London",
			narration:'In 1951, Rosalind returns to London, where a new scientific challenge awaits. At King’s College London, Rosalind begins investigating DNA with research student Raymond Gosling.\n\nX-ray photographs offer clues to its structure, but the results depend on careful preparation.\n\n"Where should we begin?" Gosling asks.\n\n"With the conditions," Rosalind replies. "We need to know exactly what we are comparing."',
			sound:'projector_loop'
		},
		acts:[
			{
				id:'act4_1',
				chapterId:'ch4',
				actNumber:'4.1',
				title:'Rosalind Begins DNA Research and Isolation',
				goal:'Rosalind begins DNA research and isolation!',
				summaryHint:"Begin with Randall’s assignment. Then show Rosalind and Wilkins in the laboratory, followed by their different lunchtime experiences.",
				bgm:'mysterious',
				framesCount:4,
				availableCards:['randall_office','common_room','basement_room','rosalind_chemist','john_randall','maurice_wilkins','colleagues','assignment_letter','lunch'],
				hint:"Begin with Randall’s assignment. Then show Rosalind and Wilkins in the laboratory, followed by their different lunchtime experiences.",
				fullIntroText:"Rosalind arrived at King’s College with years of experience and an important new task.\nBut she soon discovered that working in a new place could bring challenges beyond the science itself.",
				introText:"Rosalind arrived at King’s College with years of experience and an important new task. But she soon discovered that working in a new place could bring challenges beyond the science itself.",
				frames:[
					{
						check:(s,chars,items)=>exactMatch(s,chars,items,'randall_office',['john_randall','rosalind_chemist'],['assignment_letter']),
						solution:{setting:'randall_office',characters:['john_randall','rosalind_chemist'],items:['assignment_letter']},
						shortOutcome:"Randall's assignment",
						title:'At King’s College, Randall gave Rosalind an important new task: studying DNA with X-rays.',
						dialogue:{speaker:'Randall',text:'Rosalind, I’d like you to study DNA using your X-ray expertise.',avatar:'assets/images/characters/John Randall.png'},
						anim:'assets/images/animations/panel_4_1_1_transparent.webm',
						animScale:1.40,
						sound:'paper_slide'
					},
					{
						check:(s,chars,items)=>exactMatch(s,chars,items,'basement_room',['maurice_wilkins','rosalind_chemist'],[]),
						solution:{setting:'basement_room',characters:['maurice_wilkins','rosalind_chemist'],items:[]},
						shortOutcome:'Role misunderstanding',
						title:'Rosalind and Wilkins had different ideas about their roles, making it difficult for them to work together.',
						dialogue:{speaker:'Rosalind',text:'I think we need to be clear about our roles',avatar:'assets/images/characters/rosalindfranklin_chemist.png'},
						anim:'assets/images/animations/panel_4_1_2_transparent.webm',
						animScale:1.40,
						sound:'fail_thud'
					},
					{
						check:(s,chars,items)=>exactMatch(s,chars,items,'common_room',['maurice_wilkins','colleagues'],['lunch'])||exactMatch(s,chars,items,'common_room',['maurice_wilkins'],['lunch']),
						solution:{setting:'common_room',characters:['maurice_wilkins','colleagues'],items:['lunch']},
						shortOutcome:'Common room lunch',
						title:'At lunchtime, Wilkins joined his male colleagues in the senior common room, where they could talk about their research.',
						anim:'assets/images/animations/panel_4_1_3_transparent.webm',
						animScale:1.22,
						sound:'card_pickup'
					},
					{
						check:(s,chars,items)=>exactMatch(s,chars,items,'basement_room',['rosalind_chemist'],['lunch']),
						solution:{setting:'basement_room',characters:['rosalind_chemist'],items:['lunch']},
						shortOutcome:'Separate lab lunch',
						title:'Women were not allowed in the same room, so Rosalind ate separately in the laboratory.',
						anim:'assets/images/animations/panel_4_1_5_transparent.webm',
						animScale:1.62,
						sound:'goal_success'
					}
				],
				fails:[
					{
						check:(s,chars,items)=>s==='basement_room'&&chars.includes('rosalind_chemist')&&chars.includes('maurice_wilkins')&&items.includes('lunch'),
						text:'An awkward silence settles over the dim basement room as neither knows what to say.',
						sound:'fail_thud'
					},
					{
						check:(s,chars,items)=>s==='common_room'&&chars.includes('rosalind_chemist'),
						text:'King’s College Senior Common Room strictly enforces its male-only rule. Rosalind is barred from entering.',
						sound:'fail_thud'
					}
				]
			},
			{
				id:'act4_2',
				chapterId:'ch4',
				actNumber:'4.2',
				title:'Forms A and B of DNA',
				goal:'Rosalind discovers Form A and Form B!',
				summaryHint:"Start with the unclear DNA results. Try the drier chamber, then the humid chamber, before comparing the two films.",
				bgm:'mysterious',
				framesCount:4,
				availableCards:['basement_lab','rosalind_chemist','dna_fibers','xray_camera','dry_chamber','humid_chamber','form_a','form_b'],
				hint:"Start with the unclear DNA results. Try the drier chamber, then the humid chamber, before comparing the two films.",
				fullIntroText:"Rosalind looked carefully at her X-ray results. Some of the patterns were difficult to compare.\nCould something in the laboratory be changing the DNA?",
				introText:"Rosalind looked carefully at her X-ray results. Some of the patterns were difficult to compare. Could something in the laboratory be changing the DNA?",
				frames:[
					{
						check:(s,chars,items)=>exactMatch(s,chars,items,'basement_lab',['rosalind_chemist'],['dna_fibers','xray_camera']),
						solution:{setting:'basement_lab',characters:['rosalind_chemist'],items:['dna_fibers','xray_camera']},
						shortOutcome:'Unclear DNA patterns',
						title:'The DNA patterns were unclear. Rosalind suspected that moisture in the air might be changing the sample.',
						anim:'assets/images/animations/panel_4_2_1_transparent.webm',
						animScale:1.38,
						animOffsetX:'11%',
						sound:'fail_thud'
					},
					{
						check:(s,chars,items)=>exactMatch(s,chars,items,'basement_lab',['rosalind_chemist'],['dna_fibers','dry_chamber'])||exactMatch(s,chars,items,'basement_lab',['rosalind_chemist'],['dna_fibers','dry_chamber','xray_camera']),
						solution:{setting:'basement_lab',characters:['rosalind_chemist'],items:['dna_fibers','dry_chamber']},
						shortOutcome:'Form A pattern',
						title:'In drier conditions, DNA produced a pattern Rosalind called Form A.',
						dialogue:{speaker:'Rosalind',text:'A drier sample gives us Form A.',avatar:'assets/images/characters/rosalindfranklin_chemist.png'},
						anim:'assets/images/animations/panel_4_2_2_transparent.webm',
						animScale:1.40,
						animOffsetX:'11%',
						sound:'camera_shutter'
					},
					{
						check:(s,chars,items)=>exactMatch(s,chars,items,'basement_lab',['rosalind_chemist'],['dna_fibers','humid_chamber'])||exactMatch(s,chars,items,'basement_lab',['rosalind_chemist'],['dna_fibers','humid_chamber','xray_camera']),
						solution:{setting:'basement_lab',characters:['rosalind_chemist'],items:['dna_fibers','humid_chamber']},
						shortOutcome:'Form B pattern',
						title:'In more humid conditions, a different pattern appeared. Rosalind called this one Form B',
						dialogue:{speaker:'Rosalind',text:'More moisture and now we have Form B',avatar:'assets/images/characters/rosalindfranklin_chemist.png'},
						anim:'assets/images/animations/panel_4_2_3_transparent.webm',
						animScale:1.40,
						animOffsetX:'11%',
						sound:'camera_shutter'
					},
					{
						check:(s,chars,items)=>exactMatch(s,chars,items,'basement_lab',['rosalind_chemist'],['form_a','form_b']),
						solution:{setting:'basement_lab',characters:['rosalind_chemist'],items:['form_a','form_b']},
						shortOutcome:'Two films compared',
						title:'Rosalind placed the two films side by side. She had found an important clue: moisture could change the form of DNA.',
						anim:'assets/images/animations/panel_4_2_4_transparent.webm',
						animScale:1.40,
						sound:'goal_success'
					}
				],
				fails:[
					{
						check:(s,chars,items)=>s==='basement_lab'&&chars.includes('rosalind_chemist')&&items.includes('dna_fibers')&&!items.includes('xray_camera')&&!items.includes('dry_chamber')&&!items.includes('humid_chamber'),
						text:'Rosalind holds the DNA fiber up to the ceiling lamp, but it looks like a plain thread without camera magnification.',
						sound:'fail_thud'
					}
				]
			},
			{
				id:'act4_3',
				chapterId:'ch4',
				actNumber:'4.3',
				title:'Photograph 51',
				goal:'Rosalind and Gosling take Photo 51!',
				summaryHint:"Prepare the DNA first, then begin the X-ray exposure. Develop the film in the darkroom before helping Rosalind examine the photograph and record her observations.",
				bgm:'mysterious',
				framesCount:5,
				availableCards:['basement_lab','darkroom','rosalind_chemist','raymond_gosling','humid_chamber','xray_camera','stopwatch','film','photo_51','notebook'],
				hint:"Prepare the DNA first, then begin the X-ray exposure. Develop the film in the darkroom before helping Rosalind examine the photograph and record her observations.",
				fullIntroText:"Rosalind and Raymond Gosling continued working together.\nTo make a clear X-ray photograph, they would need a carefully prepared sample and a great deal of patience.",
				introText:"Rosalind and Raymond Gosling continued working together. To make a clear X-ray photograph, they would need a carefully prepared sample and a great deal of patience.",
				frames:[
					{
						check:(s,chars,items)=>exactMatch(s,chars,items,'basement_lab',['rosalind_chemist','raymond_gosling'],['humid_chamber']),
						solution:{setting:'basement_lab',characters:['rosalind_chemist','raymond_gosling'],items:['humid_chamber']},
						shortOutcome:'Placing DNA strand',
						title:'Rosalind and Gosling carefully placed a fine strand of DNA inside the humidity chamber.',
						anim:'assets/images/animations/panel_4_4_1_transparent.webm',
						animScale:1.32,
						sound:'card_pickup'
					},
					{
						check:(s,chars,items)=>exactMatch(s,chars,items,'basement_lab',['rosalind_chemist','raymond_gosling'],['xray_camera','stopwatch']),
						solution:{setting:'basement_lab',characters:['rosalind_chemist','raymond_gosling'],items:['xray_camera','stopwatch']},
						shortOutcome:'Long X-ray exposure',
						title:'They switched on the X-rays and began the long exposure. Now, all they could do was wait.',
						anim:'assets/images/animations/panel_4_4_2_transparent.webm',
						animScale:1.22,
						animOffsetX:'-1%',
						sound:'xray_machine'
					},
					{
						check:(s,chars,items,frame)=>(exactMatch(s,chars,items,'darkroom',['raymond_gosling'],['film'])||exactMatch(s,chars,items,'darkroom',['raymond_gosling'],['film','photo_51'])||exactMatch(s,chars,items,'darkroom',['raymond_gosling'],['photo_51']))&&(frame?.darkroomSolved||false),
						solution:{setting:'darkroom',characters:['raymond_gosling'],items:['film','photo_51']},
						shortOutcome:'Developing Photograph 51',
						title:'In the darkroom, Gosling developed the film. Slowly, Photograph 51 appeared.',
						dialogue:{speaker:'Gosling',text:'Rosalind, come and look',avatar:'assets/images/characters/Raymond Gosling.png'},
						anim:'assets/images/animations/panel_4_4_3_transparent.webm',
						animScale:1.38,
						animOffsetX:'-3.5%',
						sound:'camera_shutter',
						triggerDarkroom:true
					},
					{
						check:(s,chars,items)=>exactMatch(s,chars,items,'basement_lab',['rosalind_chemist'],['photo_51']),
						solution:{setting:'basement_lab',characters:['rosalind_chemist'],items:['photo_51']},
						shortOutcome:'Examining X-pattern',
						title:'Rosalind looked closely at its X-shaped pattern. It was an important clue that DNA had a spiral-like structure.',
						anim:'assets/images/animations/panel_4_4_4_transparent.webm',
						animScale:1.38,
						sound:'chime'
					},
					{
						check:(s,chars,items)=>exactMatch(s,chars,items,'basement_lab',['rosalind_chemist'],['photo_51','notebook']),
						solution:{setting:'basement_lab',characters:['rosalind_chemist'],items:['photo_51','notebook']},
						shortOutcome:'Recording observations',
						title:'She opened her notebook and recorded her measurements, gathering more clues about DNA’s hidden shape.',
						anim:'assets/images/animations/panel_4_4_5_transparent.webm',
						animScale:1.38,
						animOffsetX:'7.5%',
						sound:'goal_success'
					}
				],
				fails:[
					{
						check:(s,chars,items,fIdx,fState)=>s==='darkroom'&&chars.includes('raymond_gosling')&&(items.includes('film')||items.includes('photo_51'))&&(fIdx<2||(!fState||!fState[1]?.isCorrect)),
						text:'Gosling develops the film plate too early, resulting in a blank exposure.',
						sound:'fail_thud'
					},
					{
						check:(s,chars,items)=>s==='basement_lab'&&chars.includes('raymond_gosling')&&items.includes('xray_camera')&&!chars.includes('rosalind_chemist'),
						text:'Gosling struggles with the delicate camera collimator alone without Franklin’s calibration.',
						sound:'fail_thud'
					},
					{
						check:(s,chars,items)=>chars.includes('rosalind_chemist')&&items.includes('notebook')&&!items.includes('photo_51'),
						text:'Rosalind holds her pen over the blank notebook page with question marks over her head, waiting for diffraction data.',
						sound:'fail_thud'
					}
				]
			},
			{
				id:'act4_4',
				chapterId:'ch4',
				actNumber:'4.4',
				title:"The Double Helix & Next Journey",
				goal:"The search for DNA's structure!",
				summaryHint:"Follow Photograph 51 and the research report as they reach Watson and Crick. Then place the model, the published papers, and Rosalind’s next journey.",
				bgm:'sad',
				framesCount:5,
				availableCards:['kings_college','cavendish_lab','nature_publisher','rosalind_chemist','raymond_gosling','maurice_wilkins','james_watson','francis_crick','max_perutz','photo_51','research_report','double_helix_model','papers','baggage'],
				hint:"Follow Photograph 51 and the research report as they reach Watson and Crick. Then place the model, the published papers, and Rosalind’s next journey.",
				fullIntroText:"By now, scientists in different laboratories were trying to understand DNA’s structure.\nAs evidence moved between them, each new clue helped shape the search for an answer.",
				introText:"By now, scientists in different laboratories were trying to understand DNA’s structure. As evidence moved between them, each new clue helped shape the search for an answer.",
				frames:[
					{
						check:(s,chars,items)=>exactMatch(s,chars,items,'kings_college',['raymond_gosling','maurice_wilkins','james_watson'],['photo_51']),
						solution:{setting:'kings_college',characters:['raymond_gosling','maurice_wilkins','james_watson'],items:['photo_51']},
						shortOutcome:'Sharing Photograph 51',
						title:'Wilkins showed Photograph 51 to Watson without Rosalind’s knowledge. The image gave him an important clue.',
						anim:'assets/images/animations/panel_4_5_1_transparent.webm',
						animScale:1.40,
						sound:'paper_slide'
					},
					{
						check:(s,chars,items)=>exactMatch(s,chars,items,'cavendish_lab',['max_perutz','francis_crick'],['research_report']),
						solution:{setting:'cavendish_lab',characters:['max_perutz','francis_crick'],items:['research_report']},
						shortOutcome:'Sharing the report',
						title:'Perutz shared a report containing Rosalind’s research results with Crick, giving him more evidence to study.',
						anim:'assets/images/animations/panel_4_5_2_transparent.webm',
						animScale:1.40,
						sound:'paper_slide'
					},
					{
						check:(s,chars,items)=>exactMatch(s,chars,items,'cavendish_lab',['francis_crick'],['research_report','double_helix_model']),
						solution:{setting:'cavendish_lab',characters:['francis_crick'],items:['research_report','double_helix_model']},
						shortOutcome:'Developing the model',
						title:'Watson and Crick brought the clues together as they developed their model of DNA.',
						anim:'assets/images/animations/panel_4_5_3_transparent.webm',
						animScale:1.40,
						animOffsetX:'4.8%',
						sound:'wire_collapse'
					},
					{
						check:(s,chars,items)=>(s==='nature_publisher'||s==='cavendish_lab')&&exactMatch(s,chars,items,s,[],['papers']),
						solution:{setting:'nature_publisher',characters:[],items:['papers']},
						shortOutcome:'Published in Nature',
						title:'In 1953, their model was published alongside related papers, including Rosalind and Gosling’s research.',
						anim:'assets/images/animations/panel_4_5_4_transparent.webm',
						animScale:1.38,
						sound:'applause'
					},
					{
						check:(s,chars,items)=>exactMatch(s,chars,items,'cavendish_lab',['rosalind_chemist'],['double_helix_model','baggage']),
						solution:{setting:'cavendish_lab',characters:['rosalind_chemist'],items:['double_helix_model','baggage']},
						shortOutcome:'Next adventure at Birkbeck',
						title:'Rosalind saw the completed model, then packed her bags. Her next adventure awaited at Birkbeck, where she would study viruses.',
						anim:'assets/images/animations/panel_4_5_5_transparent.webm',
						animScale:1.30,
						animOffsetX:'-11.5%',
						sound:'goal_success'
					}
				],
				fails:[
					{
						check:(s,chars,items)=>chars.includes('james_watson')&&items.includes('research_report'),
						text:'Watson is baffled by the complex crystallographic formulas, shrugs, pushes the report aside, and points toward Crick.',
						sound:'fail_thud'
					},
					{
						check:(s,chars,items)=>s==='kings_college'&&chars.includes('francis_crick')&&items.includes('photo_51'),
						text:'Crick stands bewildered with a "?" over his head. (Francis Crick works in Cambridge, not at King\'s College!).',
						showQuestion:true,
						sound:'wood_thud'
					},
					{
						check:(s,chars,items)=>chars.includes('maurice_wilkins')&&items.includes('photo_51')&&(!chars.includes('raymond_gosling')||!chars.includes('james_watson')),
						text:'Wilkins holds the photograph hesitantly, unsure whom to show it to.',
						sound:'fail_thud'
					},
					{
						check:(s,chars,items,fIdx)=>chars.includes('rosalind_chemist')&&items.includes('baggage')&&fIdx<3,
						text:'Rosalind firmly shakes her head and sets her suitcase down, refusing to depart King\'s College before her DNA research is published.',
						sound:'fail_thud'
					}
				]
			}
		]
	}
];
