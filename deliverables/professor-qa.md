# Professor Q&A Preparation (18 Evidence-Based Questions & Answers)

1. **Q: Why did you argue that K-pop is "cultural exchange" rather than pure "soft power"?**  
   **A:** Following Joseph Nye (2008), soft power implies attraction that shapes political or diplomatic influence, which is very difficult for governments to prove or control. "Cultural exchange" is more accurate because fans actively reinterpret K-pop locally—through cover dance, translations, and language learning—rather than passively absorbing state messaging.

2. **Q: Does MCST's US$1.801 billion music export figure measure K-pop alone?**  
   **A:** No. As clearly noted on our Chapter 05 charts and in the essay, MCST's Content Industry Statistics cover the entire South Korean music industry (domestic ballads, live performances, distribution, agencies, and related venues), not idol pop exclusively.

3. **Q: How important is music economically compared to other South Korean exports?**  
   **A:** It is Korea's second-largest cultural export ($1.801B in 2024), behind video games ($8.503B), and remains relatively small compared to semiconductors, automobiles, or shipbuilding (Messerlin & Shin, 2017). Its wider economic significance includes spillover visibility for food, beauty, fashion, and tourism.

4. **Q: Did K-pop cause South Korea's inbound tourism to reach 20 million visitors in 2026?**  
   **A:** We must avoid claiming causation from correlation. Tourism dropped to 0.97 million in 2021 due to COVID-19 border closures and rebounded to 18.94 million in 2025 and over 20 million by November 2026 mainly due to border reopenings, airline capacity, and regional travel—with Hallyu serving as one motivating factor among several.

5. **Q: What is the main limitation of the 2026 MCST/KOFICE Overseas Hallyu Survey?**  
   **A:** It surveys 27,400 individuals aged 15–59 across 30 countries *who have already experienced Korean cultural content*. Therefore, its 69.7% favorability rate cannot be generalized to the entire population of those countries.

6. **Q: Why did you include the 37.5% negative-perception statistic if your project is about K-pop's success?**  
   **A:** Academic credibility requires presenting counter-evidence honestly. A 6.8 percentage-point rise in negative perceptions over five years—especially among respondents in their 20s (42.9%)—shows growing fatigue with hyper-commercialization and cultural oversaturation.

7. **Q: How did you avoid unsupported neuroscience claims in Chapter 03?**  
   **A:** Instead of claiming K-pop "triggers dopamine spikes," we cited peer-reviewed behavioral studies—specifically Jakubowski et al. (2017) on melodic contour and earworms, Repp & Su (2013) on sensorimotor synchronization, and Wiltermuth & Heath (2009) on synchronous movement and cooperation—and clearly labeled platform hypotheses as interpretations.

8. **Q: Why does the Music Laboratory say "simplified demonstration, not a universal formula"?**  
   **A:** Real K-pop spans ballads, rock, hip-hop, R&B, and experimental electronic tracks. Our 16-step Web Audio sequencer demonstrates basic pop layering (kick, snare, hat, bass, melody) for educational clarity, not as a claim that every K-pop song uses one template.

9. **Q: Did you copy any copyrighted songs or audio samples in the Music Laboratory?**  
   **A:** No. All sounds in the laboratory are generated mathematically in the browser using Web Audio API oscillators and white-noise buffers, playing an original C-major pentatonic arrangement created specifically for this project.

10. **Q: How does the Spotify-style Music Player respect copyright?**  
    **A:** It does not host or redistribute MP3/video files. Instead, it uses YouTube's official IFrame Player API to stream verified official artist/label music videos and provides direct outbound links to Spotify.

11. **Q: Why does the Virtual Concert sync to the Music Lab instead of the YouTube music player?**  
    **A:** Browser security policies (CORS) prohibit Web Audio `AnalyserNode` frequency analysis of cross-origin YouTube iframe streams. Syncing the concert lighting to our own Web Audio beat clock keeps the implementation 100% honest and technically reliable.

12. **Q: Why did you discuss Nepal–South Korea relations when Nepal is not in KOFICE's 30-country survey?**  
    **A:** That gap itself is academically meaningful: major surveys focus on large consumer markets, yet strong everyday cultural exchange occurs in South Asia through youth media consumption, university mobility (such as Ulsan College), and the bilateral EPS-TOPIK Korean language program.

13. **Q: Why does the Student Survey section show "Survey data not yet collected"?**  
    **A:** Because we did not administer a campus survey during development, and academic integrity prohibits inventing fake participants or simulated survey charts. We prepared the questionnaire and CSV template so real data can be collected ethically if desired.

14. **Q: What are the most serious ethical criticisms of the K-pop industry?**  
    **A:** Trainee debt and long hours, asymmetric contracts (despite 2009 seven-year contract reforms), strict appearance and weight pressures (Elfving-Hwang, 2018), online harassment, *sasaeng* privacy violations, and environmental waste from collectible physical album packaging.

15. **Q: Are "1st through 5th generation" dates scientifically fixed?**  
    **A:** No. Generational labels are informal media and industry conventions; scholars and journalists often disagree on exact start and end years, especially for 4th and 5th generation transitions.

16. **Q: Why did the 2000s digital music piracy crisis help K-pop globalize?**  
    **A:** As Parc & Kim (2020) and Oh & Lee (2013) document, collapsing domestic CD revenues pushed Korean agencies to innovate earlier with visual YouTube music videos, international touring, and multi-platform engagement.

17. **Q: Why are some countries shown as "no data" on your Global K-pop Map?**  
    **A:** Only the 30 countries included in KOFICE's 2026 survey (or top 5 countries in Korea Foundation's 2023 summary) have verified figures. Leaving unsurveyed nations as "no data" prevents misleading visual extrapolation.

18. **Q: How can this website run smoothly on GitHub Pages with no backend?**  
    **A:** It is built as a static React + Vite application using `HashRouter` for client-side routing, static verified JSON/CSV datasets in `public/data/`, local Creative Commons images, and native browser Web Audio API synthesis.
