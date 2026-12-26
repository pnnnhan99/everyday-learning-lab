# Stitch migration

UI-0 baseline ae3c571. Lint and TypeScript had no diagnostics. 305 tests and validation passed. Installed Next 16.4.2 stopped the build during its security check. See evidence/before*.jpg for Chrome samples. A dash means unchecked.

|ID and prototype|Route|Component|Status|Missing or remaining|Desktop|Mobile|Light/dark|VI/EN|Functional|
|---|---|---|---|---|---|---|---|---|---|
|[01_home_discover_dashboard_desktop](raw/01_home_discover_dashboard_desktop/code.html)|/|HomeView|PARTIAL|hero and subjects|-|-|-|-|-|
|[01_home_discover_dashboard_mobile](raw/01_home_discover_dashboard_mobile/code.html)|/|HomeView|PARTIAL|hero and subjects|-|-|-|-|-|
|[02_explore_topics_desktop](raw/02_explore_topics_desktop/code.html)|/explore|ExploreView|PARTIAL|filters|-|-|-|-|-|
|[02_explore_topics_mobile](raw/02_explore_topics_mobile/code.html)|/explore|ExploreView|PARTIAL|filters|-|-|-|-|-|
|[03_subject_hub_chemistry_desktop](raw/03_subject_hub_chemistry_desktop/code.html)|/explore|ExploreView|PARTIAL|chemistry tools|-|-|-|-|-|
|[04_05_lesson_detail_learning_journey_desktop](raw/04_05_lesson_detail_learning_journey_desktop/code.html)|/learn/[slug]|LessonDetail|PARTIAL|journey|-|-|-|-|-|
|[06_interactive_periodic_table_desktop](raw/06_interactive_periodic_table_desktop/code.html)|/chemistry/periodic-table|PeriodicTableGrid|PARTIAL|cell density|-|-|-|-|-|
|[06_interactive_periodic_table_mobile](raw/06_interactive_periodic_table_mobile/code.html)|/chemistry/periodic-table|PeriodicTableGrid|PARTIAL|cell density|-|-|-|-|-|
|[07_chemical_element_detail_desktop](raw/07_chemical_element_detail_desktop/code.html)|/chemistry/periodic-table|PeriodicElementDetails|PARTIAL|modal|-|-|-|-|-|
|[08_chemistry_laboratory_desktop](raw/08_chemistry_laboratory_desktop/code.html)|/lab/chemistry|Laboratory|PARTIAL|workspace|-|-|-|-|-|
|[08_chemistry_laboratory_mobile](raw/08_chemistry_laboratory_mobile/code.html)|/lab/chemistry|Laboratory|PARTIAL|workspace|-|-|-|-|-|
|[09_reaction_result_desktop](raw/09_reaction_result_desktop/code.html)|/lab/chemistry|Laboratory|PARTIAL|results|-|-|-|-|-|
|[10_simulation_library_desktop](raw/10_simulation_library_desktop/code.html)|/lab|SimulationLibrary|PARTIAL|filter|-|-|-|-|-|
|[11_simulation_runner_desktop](raw/11_simulation_runner_desktop/code.html)|/lab/[simulationId]|SimulationInputs|PARTIAL|controls|-|-|-|-|-|
|[12_run_comparison_desktop](raw/12_run_comparison_desktop/code.html)|/lab/[simulationId]|RunComparison|PARTIAL|overflow|-|-|-|-|-|
|[13_3d_laboratory_desktop](raw/13_3d_laboratory_desktop/code.html)|/lab/3d|Scene|PARTIAL|canvas|-|-|-|-|-|
|[14_substance_catalog_desktop](raw/14_substance_catalog_desktop/code.html)|/elements|ElementsView|PARTIAL|cards|-|-|-|-|-|
|[15_reaction_catalog_desktop](raw/15_reaction_catalog_desktop/code.html)|/reactions|ReactionsView|PARTIAL|cards|-|-|-|-|-|
|[16_17_challenges_library_detail_desktop](raw/16_17_challenges_library_detail_desktop/code.html)|/challenges/[id]|ChallengeDetail|PARTIAL|library and detail|-|-|-|-|-|
|[18_profile_preferences_desktop](raw/18_profile_preferences_desktop/code.html)|/profile|ProfileView|PARTIAL|preferences|-|-|-|-|-|
|[19_admin_workspace_desktop](raw/19_admin_workspace_desktop/code.html)|/admin|AdminForms|PARTIAL|authorization|-|-|-|-|-|
|[20_global_system_states_desktop](raw/20_global_system_states_desktop/code.html)|/*|AppShell|PARTIAL|offline|-|-|-|-|-|
|[future_features_design_concepts_only_desktop](raw/future_features_design_concepts_only_desktop/code.html)|-|-|DEFERRED|outside MVP|-|-|-|-|-|

UI-A. Theme bootstrap, local preferences, font subsets, drawer, rail and bottom navigation. Browser acceptance tracked below.

UI-B. Domain accents and local illustration, Explore search and chemistry links, lesson navigation and assessment surfaces. Recommendations remain catalog-driven.

UI-C. Bench selection stages substances for Mix. Drag retains automatic mixing. Separate catalog cards, horizontally scrolling scientific grid and modal results.

UI-D. Registry filters, localized model summaries, two-column runner, projectile plot from engine samples with independent axes in metres, responsive canvas and scrollable comparisons.

UI-E. Local display settings, Radix confirmations, translated admin controls, offline status and system states. Existing server authorization remains authoritative.
