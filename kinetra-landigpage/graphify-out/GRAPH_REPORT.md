# Graph Report - kinetra-landigpage  (2026-12-09)

## Corpus Check
- 243 files · ~230,097 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 40 file(s) not represented in the graph (top: .csv 37, .example 1, (none) 1)

## Summary
- 1065 nodes · 2168 edges · 105 communities (39 shown, 66 thin omitted)
- Extraction: 93% EXTRACTED · 7% INFERRED · 0% AMBIGUOUS · INFERRED: 144 edges (avg confidence: 0.84)
- Token cost: 123,500 input · 29,000 output

## Community Hubs (Navigation)
- Landing Page Sections & Layout
- App Routing & TV Layout
- Design System Generation & Token Export
- Build Config & Deployment
- UI/UX Skill Core & Tests
- Web Stack Search & Freshness
- Data Validation Contracts
- React Best Practices Guide
- Design System Modes & Formatting
- Preview CLI Tests
- HTML Preview Generation
- Design System Generator & RTL
- Design System Token Helpers
- Core Data Quality Tests
- Vite Features & Plugin API
- Node.js Backend Architecture
- BM25 Search & Tokenizer
- Skill Script Test Suites
- Search Domain Tests
- Palette Selection & Contrast
- Catalog Refresh Tests
- React Composition Patterns
- Domain Detection Tests
- Reasoning Contract Tests
- Query Normalization & Rewriting
- CSV Data Loading Helpers
- Font & Icon Catalog Checks
- Product Type Reasoning Map
- Luminance & Dark Palette
- BM25 Core Search
- Decision Rules Parsing
- Style Taxonomy Tests
- Vite 8 Rolldown Migration
- Frontend Design & WCAG Principles
- Anti-Pattern Mode Filtering
- Form UX Row Tests
- Benchmark Threshold Gate
- RTL Filter Tests
- Skill Script Path Tests
- WCAG 2.2 Accessibility Reference
- Row Identity Resolution
- Catalog Summary Line Endings
- Style Identity Contract Tests
- Token CLI Tests
- Map Guidance Tests
- RTL Data Contract Tests
- Text Layout Data Contracts
- Kinetra TV Routing & Deployment
- Oxlint Configuration
- React Bundle Deferral Rules
- Stack Flag With Design System
- Metric Math Tests
- RTL CLI Tests
- Kinetra Landing Architecture
- UI/UX & SEO Quick Reference
- Event Listeners & SWR Dedup
- IME Guidance Tests
- Fixture Validation Tests
- Kinetra SPA Routing & Tokens
- Vite Skill Documentation
- Oxlint Skill & Migration
- Kinetra SVG Icon Sprite
- Skills CLI & Quality Verification
- RTL Level Normalization
- Style Search Destination
- RTL Row Filtering
- Vite Asset Import Queries
- Vite Environment Variables
- Vite Glob Imports
- Vite WebAssembly Integration
- Vite Plugin Hooks
- Kinetra Icon Asset

## God Nodes (most connected - your core abstractions)
1. `search()` - 64 edges
2. `DesignSystemGenerator` - 46 edges
3. `search_stack()` - 36 edges
4. `generate_design_system()` - 33 edges
5. `react` - 29 edges
6. `Heading()` - 27 edges
7. `format_preview_html()` - 26 edges
8. `Container()` - 25 edges
9. `react-router-dom` - 20 edges
10. `BM25` - 18 edges

## Surprising Connections (you probably didn't know these)
- `Generic state/actions/meta Context Interface for Dependency Injection` --semantically_similar_to--> `Node.js Backend Best Practices Checklist`  [INFERRED] [semantically similar]
  .agents/skills/composition-patterns/rules/state-context-interface.md → .agents/skills/nodejs-backend-patterns/SKILL.md
- `GitHub Pages SPA Fallback Redirect` --conceptually_related_to--> `App Pathname Router`  [INFERRED]
  public/404.html → docs/ARCHITECTURE.md
- `GitHub Pages SPA Fallback (404.html)` --implements--> `Kinetra SPA Router (pathname + popstate)`  [INFERRED]
  public/404.html → docs/ARCHITECTURE.md
- `TestBm25CoreBehavior` --uses--> `BM25`  [INFERRED]
  .agents/skills/ui-ux-pro-max/scripts/tests/test_core.py → .agents/skills/ui-ux-pro-max/scripts/core.py
- `TestReasoningMatch` --uses--> `DesignSystemGenerator`  [INFERRED]
  .agents/skills/ui-ux-pro-max/scripts/tests/test_core.py → .agents/skills/ui-ux-pro-max/scripts/design_system.py

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Compound Components with Dependency-Injected Context** — _agents_skills_composition_patterns_rules_architecture_compound_components_compound_components, _agents_skills_composition_patterns_rules_state_context_interface_generic_context_interface, _agents_skills_composition_patterns_rules_state_lift_state_lift_state_into_providers, _agents_skills_composition_patterns_rules_state_decouple_implementation_decouple_state_from_ui [INFERRED 0.85]
- **Keyboard Operability and Focus Management Flow** — _agents_skills_accessibility_references_a11y_patterns_modal_focus_trap, _agents_skills_accessibility_references_a11y_patterns_skip_link, _agents_skills_accessibility_skill_focus_visible, _agents_skills_accessibility_skill_target_size [INFERRED 0.75]
- **Eliminating Waterfalls Rule Group** — _agents_skills_react_best_practices_rules_async_cheap_condition_before_await_cheap_conditions_before_async_flags, _agents_skills_react_best_practices_rules_async_defer_await_defer_await_until_needed, _agents_skills_react_best_practices_rules_async_dependencies_dependency_based_parallelization, _agents_skills_react_best_practices_rules_async_api_routes_prevent_waterfall_chains_api_routes, _agents_skills_react_best_practices_rules_async_parallel_promise_all_parallel, _agents_skills_react_best_practices_rules_async_suspense_boundaries_strategic_suspense_boundaries [EXTRACTED 1.00]
- **Bundle Size Optimization Rule Group** — _agents_skills_react_best_practices_rules_bundle_barrel_imports_avoid_barrel_file_imports, _agents_skills_react_best_practices_rules_bundle_analyzable_paths_statically_analyzable_paths, _agents_skills_react_best_practices_rules_bundle_conditional_conditional_module_loading [EXTRACTED 1.00]
- **useEffectEvent / Stable Callback Refs Cluster** — _agents_skills_react_best_practices_rules_advanced_effect_event_deps_effect_events_not_in_deps, _agents_skills_react_best_practices_rules_advanced_event_handler_refs_event_handlers_in_refs, _agents_skills_react_best_practices_rules_advanced_use_latest_useeffectevent_stable_callback [INFERRED 0.85]
- **JavaScript micro-optimization rules (single-pass iteration and O(1) lookups)** — _agents_skills_react_best_practices_rules_js_index_maps_build_index_maps, _agents_skills_react_best_practices_rules_js_set_map_lookups_set_map_lookups, _agents_skills_react_best_practices_rules_js_combine_iterations_combine_array_iterations, _agents_skills_react_best_practices_rules_js_flatmap_filter_flatmap_map_and_filter, _agents_skills_react_best_practices_rules_js_cache_property_access_cache_property_access_in_loops, _agents_skills_react_best_practices_rules_js_hoist_regexp_hoist_regexp_creation, _agents_skills_react_best_practices_rules_js_min_max_loop_loop_for_min_max [INFERRED 0.85]
- **Bundle size optimization rules** — _agents_skills_react_best_practices_rules_bundle_defer_third_party_defer_third_party_libraries, _agents_skills_react_best_practices_rules_bundle_dynamic_imports_dynamic_imports_heavy_components, _agents_skills_react_best_practices_rules_bundle_preload_preload_on_user_intent [INFERRED 0.85]
- **Client-side event and storage deduplication flow** — _agents_skills_react_best_practices_rules_client_event_listeners_deduplicate_global_event_listeners, _agents_skills_react_best_practices_rules_client_swr_dedup_swr_automatic_deduplication, _agents_skills_react_best_practices_rules_client_passive_event_listeners_passive_event_listeners, _agents_skills_react_best_practices_rules_client_localstorage_schema_versioned_localstorage, _agents_skills_react_best_practices_rules_js_cache_storage_cache_storage_api_calls [INFERRED 0.85]
- **React re-render optimization techniques** — kinetra_landigpage__agents_skills_react_best_practices_rules_rerender_derived_state_no_effect_derived_state_during_render, kinetra_landigpage__agents_skills_react_best_practices_rules_rerender_derived_state_subscribe_derived_state, kinetra_landigpage__agents_skills_react_best_practices_rules_rerender_functional_setstate_functional_setstate, kinetra_landigpage__agents_skills_react_best_practices_rules_rerender_lazy_state_init_lazy_state_init, kinetra_landigpage__agents_skills_react_best_practices_rules_rerender_memo_memoized_components, kinetra_landigpage__agents_skills_react_best_practices_rules_rerender_memo_with_default_value_stable_default_constant, kinetra_landigpage__agents_skills_react_best_practices_rules_rerender_transitions_non_urgent_transitions, kinetra_landigpage__agents_skills_react_best_practices_rules_rerender_use_deferred_value_use_deferred_value, kinetra_landigpage__agents_skills_react_best_practices_rules_rerender_use_ref_transient_values_useref_transient_values, kinetra_landigpage__agents_skills_react_best_practices_rules_rerender_no_inline_components_no_inline_components [INFERRED 0.85]
- **RSC server performance optimization flow** — kinetra_landigpage__agents_skills_react_best_practices_rules_server_parallel_fetching_parallel_data_fetching, kinetra_landigpage__agents_skills_react_best_practices_rules_server_parallel_nested_fetching_parallel_nested_fetching, kinetra_landigpage__agents_skills_react_best_practices_rules_server_cache_react_react_cache_dedup, kinetra_landigpage__agents_skills_react_best_practices_rules_server_cache_lru_cross_request_lru_cache, kinetra_landigpage__agents_skills_react_best_practices_rules_server_serialization_minimize_serialization, kinetra_landigpage__agents_skills_react_best_practices_rules_server_dedup_props_avoid_duplicate_serialization [INFERRED 0.85]
- **Vite skill documentation set** — kinetra_landigpage__agents_skills_vite_skill_vite, kinetra_landigpage__agents_skills_vite_references_core_config_vite_configuration, kinetra_landigpage__agents_skills_vite_references_build_and_ssr_vite_build_and_ssr, kinetra_landigpage__agents_skills_vite_generation_vite_skill_generation_info [INFERRED 0.85]
- **Vite Environment API Runtime Models** — _agents_skills_vite_references_environment_api_environment_api, _agents_skills_vite_references_environment_api_runnable_dev_environment, _agents_skills_vite_references_environment_api_fetchable_dev_environment, _agents_skills_vite_references_environment_api_build_environments, _agents_skills_vite_references_environment_api_per_environment_plugins [EXTRACTED 1.00]
- **Vite 8 Rolldown Migration Concepts** — _agents_skills_vite_references_rolldown_migration_vite8_rolldown_oxc_migration, _agents_skills_vite_references_rolldown_migration_rolldown_options, _agents_skills_vite_references_rolldown_migration_oxc_transformer_config, _agents_skills_vite_references_rolldown_migration_rolldown_breaking_changes, _agents_skills_vite_references_rolldown_migration_gradual_migration_rolldown_vite [EXTRACTED 1.00]
- **Vite Skill Reference Docs (Features, Plugin API, Environment, Rolldown)** — _agents_skills_vite_references_core_features_vite_features, _agents_skills_vite_references_core_plugin_api_vite_plugin_api, _agents_skills_vite_references_environment_api_environment_api, _agents_skills_vite_references_rolldown_migration_rolldown_migration [INFERRED 0.85]

## Communities (105 total, 66 thin omitted)

### Community 0 - "Landing Page Sections & Layout"
Cohesion: 0.08
Nodes (47): react, Footer(), Navbar(), NavLinks(), benefits, BenefitsSection(), ContactSection(), faqs (+39 more)

### Community 1 - "App Routing & TV Layout"
Cohesion: 0.05
Nodes (39): react-router-dom, App(), ScreenSection(), ContactChannel(), FAQChannel(), HomeChannel(), NotFoundChannel(), ProcessChannel() (+31 more)

### Community 2 - "Design System Generation & Token Export"
Cohesion: 0.07
Nodes (15): build_design_tokens(), _css_font_family(), format_master_md(), format_tokens_css(), format_tokens_dtcg(), generate_design_system(), persist_design_system(), _root_block() (+7 more)

### Community 3 - "Build Config & Deployment"
Cohesion: 0.06
Nodes (31): dependencies, react@^19.3.1, react-dom@^19.3.1, react-router-dom@^7.18.6, devDependencies, oxlint@^1.90.0, @types/react@^19.3.0, @types/react-dom@^19.3.0 (+23 more)

### Community 4 - "UI/UX Skill Core & Tests"
Cohesion: 0.11
Nodes (5): _passes_threshold(), _query_coverage(), _suggest_terms(), read_rows(), main()

### Community 5 - "Web Stack Search & Freshness"
Cohesion: 0.08
Nodes (9): _exact_stack_identifier(), search_stack(), _valid_max_results(), TestDiagnosticsContracts, _rows(), TestNativeDesktopStackFreshness, TestTextLayoutRetrieval, _rows() (+1 more)

### Community 6 - "Data Validation Contracts"
Cohesion: 0.15
Nodes (22): _check_app_interface_contract(), _check_chart_contract(), _check_color_contract(), _check_core_data_contract(), _check_file(), _check_icon_contract(), _check_landing_claims(), _check_motion_contract() (+14 more)

### Community 7 - "React Best Practices Guide"
Cohesion: 0.09
Nodes (13): React Best Practices Guide (compiled AGENTS.md), Rules Build Pipeline, Rule File Naming Convention, Advanced Patterns, Bundle Size Optimization, Client-Side Data Fetching, Eliminating Waterfalls, JavaScript Performance (+5 more)

### Community 8 - "Design System Modes & Formatting"
Cohesion: 0.10
Nodes (12): ansi_ljust(), format_ascii_box(), add_wrapped(), wrap_text(), format_markdown(), hex_to_ansi(), _mode_support_labels(), _query_wants_dark() (+4 more)

### Community 9 - "Preview CLI Tests"
Cohesion: 0.09
Nodes (7): _parse(), _run_search(), _TagCollector, TestPreviewCli, TestPreviewEscaping, TestPreviewNoScriptInjectionInCss, TestPreviewStructure

### Community 10 - "HTML Preview Generation"
Cohesion: 0.12
Nodes (15): _button_outline_text_color(), safe_slug(), _write_persisted_file(), _attr(), _css_color(), _css_font(), format_preview_html(), _format_ratio() (+7 more)

### Community 11 - "Design System Generator & RTL"
Cohesion: 0.14
Nodes (4): DesignSystemGenerator, TestEndToEndCoherence, TestLightResultOutputCoherence, ArabicSynonymsAndRtlPreviewTest

### Community 12 - "Design System Token Helpers"
Cohesion: 0.11
Nodes (8): _detect_page_type(), _flatten_tokens(), format_page_override_md(), _generate_intelligent_overrides(), _resolve_dial(), resolve_preview_locale(), _resolve_token_reference(), format_output()

### Community 13 - "Core Data Quality Tests"
Cohesion: 0.14
Nodes (11): read_rows(), TestAccessibilityGuidance, TestChartsTypographyAndIcons, TestCurrentReactGuidance, TestSemanticColors, _check_typography_contract(), _configured_font_names(), contrast_ratio() (+3 more)

### Community 14 - "Vite Features & Plugin API"
Cohesion: 0.10
Nodes (21): Chunk Import Map Optimization, Vite Environment Variables (import.meta.env), Glob Import (import.meta.glob), Vite HMR API (import.meta.hot), Vite Features Reference, Vite HMR API (import.meta.hot), WebAssembly ESM Integration, Vite Plugin Client-Server Communication (+13 more)

### Community 15 - "Node.js Backend Architecture"
Cohesion: 0.10
Nodes (3): UserController, UserRepository, UserService

### Community 16 - "BM25 Search & Tokenizer"
Cohesion: 0.18
Nodes (3): BM25, _suggest_identities(), TestTokenizer

### Community 17 - "Skill Script Test Suites"
Cohesion: 0.14
Nodes (3): _node_available(), _check_reasoning_contract(), _load_catalog_json()

### Community 19 - "Palette Selection & Contrast"
Cohesion: 0.18
Nodes (5): _contrast_ratio(), _derive_dark_palette(), _select_palette_for_mode(), TestPaletteSelection, TestPreviewContrast

### Community 23 - "Reasoning Contract Tests"
Cohesion: 0.20
Nodes (3): read_rows(), TestLandingAndStackContract, TestReasoningContract

### Community 24 - "Query Normalization & Rewriting"
Cohesion: 0.17
Nodes (6): _contains_phrase(), _legacy_successor_guidance(), _normalize(), _rewrite_query_for_domain(), _stack_query_requests_legacy(), _stack_row_filter()

### Community 25 - "CSV Data Loading Helpers"
Cohesion: 0.19
Nodes (7): _domain_keywords(), _file_signature(), _get_bm25(), _load_csv(), _load_csv_snapshot(), _load_product_keywords(), _load_rows_or_empty()

### Community 26 - "Font & Icon Catalog Checks"
Cohesion: 0.26
Nodes (8): TestGeneratedCatalogContract, _catalog_date(), _check_catalog_contract(), _check_catalog_summary(), _check_font_catalog(), _check_phosphor_catalog(), _imported_weights(), _valid_google_fonts_exclusion_source()

### Community 28 - "Luminance & Dark Palette"
Cohesion: 0.24
Nodes (4): _palette_is_dark(), _relative_luminance(), TestLuminance, TestPreviewDarkMode

### Community 29 - "BM25 Core Search"
Cohesion: 0.22
Nodes (5): _exact_match_diagnostic(), _project_row(), _search_csv(), _search_csv_detailed(), TestBm25CoreBehavior

### Community 30 - "Decision Rules Parsing"
Cohesion: 0.27
Nodes (4): apply_decision_rules(), _object_without_duplicates(), parse_decision_rules(), _validate_action()

### Community 32 - "Vite 8 Rolldown Migration"
Cohesion: 0.25
Nodes (8): Vite Chunk Import Map Optimization, Vite Plugin Context Meta, Rolldown Hook Filters for Vite Plugins, Gradual Migration via rolldown-vite, Oxc Transformer and JSX Config Migration, Rolldown Migration Breaking Changes, Rolldown Options Migration, Vite 8 Rolldown and Oxc Migration

### Community 33 - "Frontend Design & WCAG Principles"
Cohesion: 0.29
Nodes (3): Focus Visible (WCAG 2.4.7), Apache License 2.0, AI-Generated Design Tells (anti-pattern catalogue)

### Community 38 - "Skill Script Path Tests"
Cohesion: 0.38
Nodes (3): resolve(), shipped_invocations(), SkillScriptPathsTest

### Community 39 - "WCAG 2.2 Accessibility Reference"
Cohesion: 0.33
Nodes (4): What Changed from WCAG 2.1 to 2.2, WCAG 2.2 Conformance Levels A / AA / AAA, WCAG POUR Principles, Target Size Minimum 24x24 CSS px (WCAG 2.5.8)

### Community 40 - "Row Identity Resolution"
Cohesion: 0.33
Nodes (3): _exact_row_identity(), _row_identities(), _style_identity()

### Community 43 - "Style Identity Contract Tests"
Cohesion: 0.47
Nodes (3): split_values(), style_identities(), TestStyleIdentityContract

### Community 48 - "Kinetra TV Routing & Deployment"
Cohesion: 0.40
Nodes (6): Document Head: SEO Meta, Open Graph, Fonts, Canonical URL, GitHub Pages SPA 404 Redirect Shim, Channel-Based Routing (CH 01–CH 08 and CH 404), GitHub Pages Deployment with Subpath Base URL, Kinetra Trinitron 2000 TV Metaphor, TVLayout Shell (chassis, side panel, POWER/VOL state)

### Community 49 - "Oxlint Configuration"
Cohesion: 0.33
Nodes (5): plugins, rules, react/only-export-components, react/rules-of-hooks, $schema

### Community 54 - "Kinetra Landing Architecture"
Cohesion: 0.40
Nodes (5): App Pathname Router, Comic Style Token System, Kinetra Landing Page Architecture, LandingPage Section Composition, GitHub Pages SPA Fallback Redirect

### Community 56 - "UI/UX & SEO Quick Reference"
Cohesion: 0.50
Nodes (5): Structured Data (JSON-LD) Reference, SEO Optimization Skill, Professional UI + Pre-Delivery Checklist, Full UI/UX Rule Set Quick Reference, UI/UX Pro Max Design Intelligence Skill

### Community 65 - "Kinetra SPA Routing & Tokens"
Cohesion: 0.67
Nodes (4): Kinetra Landing Page Architecture, Kinetra SPA Router (pathname + popstate), Kinetra Style Token System, GitHub Pages SPA Fallback (404.html)

### Community 67 - "Vite Skill Documentation"
Cohesion: 0.67
Nodes (4): Vite Skill Generation Info, Vite Build and SSR, Vite Configuration, Vite Skill

### Community 70 - "Kinetra SVG Icon Sprite"
Cohesion: 0.67
Nodes (3): Kinetra SVG Icon Sprite, Kinetra UI and Feature Icon Set (Feather-style stroke symbols), Social Brand Icon Set (Bluesky, Discord, GitHub, X)

## Knowledge Gaps
- **48 isolated node(s):** `Document Head: SEO Meta, Open Graph, Fonts, Canonical URL`, `GitHub Pages SPA 404 Redirect Shim`, `WCAG POUR Principles`, `Focus Visible (WCAG 2.4.7)`, `Target Size Minimum 24x24 CSS px (WCAG 2.5.8)` (+43 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 343 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **66 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `search()` connect `Search Domain Tests` to `UI/UX Skill Core & Tests`, `Web Stack Search & Freshness`, `Design System Generator & RTL`, `Design System Token Helpers`, `Core Data Quality Tests`, `BM25 Search & Tokenizer`, `Skill Script Test Suites`, `Domain Detection Tests`, `Query Normalization & Rewriting`, `CSV Data Loading Helpers`, `Product Type Reasoning Map`, `BM25 Core Search`, `Style Taxonomy Tests`, `Form UX Row Tests`, `RTL Filter Tests`, `Row Identity Resolution`, `Map Guidance Tests`, `RTL Data Contract Tests`, `Multi-Domain Search Tests`, `IME Guidance Tests`, `RTL Level Normalization`, `Style Search Destination`, `RTL Row Filtering`?**
  _High betweenness centrality (0.056) - this node is a cross-community bridge._
- **Are the 6 inferred relationships involving `DesignSystemGenerator` (e.g. with `TestReasoningMatch` and `TestReasoningContract`) actually correct?**
  _`DesignSystemGenerator` has 6 INFERRED edges - model-reasoned connections that need verification._
- **What connects `Document Head: SEO Meta, Open Graph, Fonts, Canonical URL`, `GitHub Pages SPA 404 Redirect Shim`, `WCAG POUR Principles` to the rest of the system?**
  _48 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Landing Page Sections & Layout` be split into smaller, more focused modules?**
  _Cohesion score 0.08385093167701864 - nodes in this community are weakly interconnected._
- **Why does `DesignSystemGenerator` connect `Design System Generator & RTL` to `Design System Generation & Token Export`, `UI/UX Skill Core & Tests`, `Design System Modes & Formatting`, `Style Resolution & Matching`, `Design System Token Helpers`, `Skill Script Test Suites`, `Reasoning Contract Tests`, `Product Type Reasoning Map`, `Multi-Domain Search Tests`?**
  _High betweenness centrality (0.041) - this node is a cross-community bridge._
- **Should `App Routing & TV Layout` be split into smaller, more focused modules?**
  _Cohesion score 0.05365686944634313 - nodes in this community are weakly interconnected._
- **Why does `CatalogRefreshTest` connect `Catalog Refresh Tests` to `UI/UX Skill Core & Tests`?**
  _High betweenness centrality (0.020) - this node is a cross-community bridge._