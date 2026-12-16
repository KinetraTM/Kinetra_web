# Graph Report - kinetra-landigpage  (2026-12-16)

## Corpus Check
- 191 files · ~244,797 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 52 file(s) not represented in the graph (top: .csv 37, .css 11, (none) 2)

## Summary
- 979 nodes · 1820 edges · 94 communities (33 shown, 61 thin omitted)
- Extraction: 93% EXTRACTED · 7% INFERRED · 0% AMBIGUOUS · INFERRED: 134 edges (avg confidence: 0.84)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `336dbec3`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- check-import-case.mjs
- App Routing & TV Layout
- design_system.py
- Build Config & Deployment
- UI/UX Skill Core & Tests
- Web Stack Search & Freshness
- Data Validation Contracts
- React Best Practices Guide
- format_ascii_box
- _TagCollector
- preview.py
- DesignSystemGenerator
- generate_design_system
- _style_is_dark_primary
- Vite Features & Plugin API
- Node.js Backend Architecture
- BM25 Search & Tokenizer
- search.py
- Search Domain Tests
- _contrast_ratio
- Catalog Refresh Tests
- React Composition Patterns
- Domain Detection Tests
- _run_search
- core.py
- CSV Data Loading Helpers
- safe_slug
- _select_palette_for_mode
- test_design_system_mode.py
- BM25 Core Search
- test_core.py
- Style Taxonomy Tests
- Vite 8 Rolldown Migration
- Frontend Design & WCAG Principles
- _filter_anti_patterns_for_mode
- Form UX Row Tests
- Benchmark Threshold Gate
- RTL Filter Tests
- Skill Script Path Tests
- WCAG 2.2 Accessibility Reference
- Row Identity Resolution
- TokenCliTest
- Catalog Summary Line Endings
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
- Oxlint Skill & Migration
- Skills CLI & Quality Verification
- RTL Level Normalization
- Style Search Destination
- RTL Row Filtering
- Vite Asset Import Queries
- Vite Glob Imports
- Vite WebAssembly Integration
- Vite Plugin Hooks

## God Nodes (most connected - your core abstractions)
1. `search()` - 64 edges
2. `DesignSystemGenerator` - 46 edges
3. `search_stack()` - 36 edges
4. `generate_design_system()` - 33 edges
5. `format_preview_html()` - 26 edges
6. `BM25` - 18 edges
7. `detect_domain()` - 18 edges
8. `_contrast_ratio()` - 16 edges
9. `read_rows()` - 16 edges
10. `App()` - 16 edges

## Surprising Connections (you probably didn't know these)
- `Generic state/actions/meta Context Interface for Dependency Injection` --semantically_similar_to--> `Node.js Backend Best Practices Checklist`  [INFERRED] [semantically similar]
  .agents/skills/composition-patterns/rules/state-context-interface.md → .agents/skills/nodejs-backend-patterns/SKILL.md
- `GitHub Pages SPA Fallback Redirect` --conceptually_related_to--> `App Pathname Router`  [INFERRED]
  public/404.html → docs/ARCHITECTURE.md
- `GitHub Pages SPA Fallback (404.html)` --implements--> `Kinetra SPA Router (pathname + popstate)`  [INFERRED]
  public/404.html → docs/ARCHITECTURE.md
- `TestBm25CoreBehavior` --uses--> `BM25`  [INFERRED]
  .agents/skills/ui-ux-pro-max/scripts/tests/test_core.py → .agents/skills/ui-ux-pro-max/scripts/core.py
- `TestLightResultOutputCoherence` --uses--> `DesignSystemGenerator`  [INFERRED]
  .agents/skills/ui-ux-pro-max/scripts/tests/test_design_system_mode.py → .agents/skills/ui-ux-pro-max/scripts/design_system.py

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Bundle Size Optimization Rule Group** — _agents_skills_react_best_practices_rules_bundle_barrel_imports_avoid_barrel_file_imports, _agents_skills_react_best_practices_rules_bundle_analyzable_paths_statically_analyzable_paths, _agents_skills_react_best_practices_rules_bundle_conditional_conditional_module_loading [EXTRACTED 1.00]
- **Eliminating Waterfalls Rule Group** — _agents_skills_react_best_practices_rules_async_cheap_condition_before_await_cheap_conditions_before_async_flags, _agents_skills_react_best_practices_rules_async_defer_await_defer_await_until_needed, _agents_skills_react_best_practices_rules_async_dependencies_dependency_based_parallelization, _agents_skills_react_best_practices_rules_async_api_routes_prevent_waterfall_chains_api_routes, _agents_skills_react_best_practices_rules_async_parallel_promise_all_parallel, _agents_skills_react_best_practices_rules_async_suspense_boundaries_strategic_suspense_boundaries [EXTRACTED 1.00]
- **Vite 8 Rolldown Migration Concepts** — _agents_skills_vite_references_rolldown_migration_vite8_rolldown_oxc_migration, _agents_skills_vite_references_rolldown_migration_rolldown_options, _agents_skills_vite_references_rolldown_migration_oxc_transformer_config, _agents_skills_vite_references_rolldown_migration_rolldown_breaking_changes, _agents_skills_vite_references_rolldown_migration_gradual_migration_rolldown_vite [EXTRACTED 1.00]
- **Vite Environment API Runtime Models** — _agents_skills_vite_references_environment_api_environment_api, _agents_skills_vite_references_environment_api_runnable_dev_environment, _agents_skills_vite_references_environment_api_fetchable_dev_environment, _agents_skills_vite_references_environment_api_build_environments, _agents_skills_vite_references_environment_api_per_environment_plugins [EXTRACTED 1.00]
- **Keyboard Operability and Focus Management Flow** — _agents_skills_accessibility_references_a11y_patterns_modal_focus_trap, _agents_skills_accessibility_references_a11y_patterns_skip_link, _agents_skills_accessibility_skill_focus_visible, _agents_skills_accessibility_skill_target_size [INFERRED 0.75]
- **Bundle size optimization rules** — _agents_skills_react_best_practices_rules_bundle_defer_third_party_defer_third_party_libraries, _agents_skills_react_best_practices_rules_bundle_dynamic_imports_dynamic_imports_heavy_components, _agents_skills_react_best_practices_rules_bundle_preload_preload_on_user_intent [INFERRED 0.85]
- **Client-side event and storage deduplication flow** — _agents_skills_react_best_practices_rules_client_event_listeners_deduplicate_global_event_listeners, _agents_skills_react_best_practices_rules_client_swr_dedup_swr_automatic_deduplication, _agents_skills_react_best_practices_rules_client_passive_event_listeners_passive_event_listeners, _agents_skills_react_best_practices_rules_client_localstorage_schema_versioned_localstorage, _agents_skills_react_best_practices_rules_js_cache_storage_cache_storage_api_calls [INFERRED 0.85]
- **Compound Components with Dependency-Injected Context** — _agents_skills_composition_patterns_rules_architecture_compound_components_compound_components, _agents_skills_composition_patterns_rules_state_context_interface_generic_context_interface, _agents_skills_composition_patterns_rules_state_lift_state_lift_state_into_providers, _agents_skills_composition_patterns_rules_state_decouple_implementation_decouple_state_from_ui [INFERRED 0.85]
- **JavaScript micro-optimization rules (single-pass iteration and O(1) lookups)** — _agents_skills_react_best_practices_rules_js_index_maps_build_index_maps, _agents_skills_react_best_practices_rules_js_set_map_lookups_set_map_lookups, _agents_skills_react_best_practices_rules_js_combine_iterations_combine_array_iterations, _agents_skills_react_best_practices_rules_js_flatmap_filter_flatmap_map_and_filter, _agents_skills_react_best_practices_rules_js_cache_property_access_cache_property_access_in_loops, _agents_skills_react_best_practices_rules_js_hoist_regexp_hoist_regexp_creation, _agents_skills_react_best_practices_rules_js_min_max_loop_loop_for_min_max [INFERRED 0.85]
- **React re-render optimization techniques** — kinetra_landigpage__agents_skills_react_best_practices_rules_rerender_derived_state_no_effect_derived_state_during_render, kinetra_landigpage__agents_skills_react_best_practices_rules_rerender_derived_state_subscribe_derived_state, kinetra_landigpage__agents_skills_react_best_practices_rules_rerender_functional_setstate_functional_setstate, kinetra_landigpage__agents_skills_react_best_practices_rules_rerender_lazy_state_init_lazy_state_init, kinetra_landigpage__agents_skills_react_best_practices_rules_rerender_memo_memoized_components, kinetra_landigpage__agents_skills_react_best_practices_rules_rerender_memo_with_default_value_stable_default_constant, kinetra_landigpage__agents_skills_react_best_practices_rules_rerender_transitions_non_urgent_transitions, kinetra_landigpage__agents_skills_react_best_practices_rules_rerender_use_deferred_value_use_deferred_value, kinetra_landigpage__agents_skills_react_best_practices_rules_rerender_use_ref_transient_values_useref_transient_values, kinetra_landigpage__agents_skills_react_best_practices_rules_rerender_no_inline_components_no_inline_components [INFERRED 0.85]
- **RSC server performance optimization flow** — kinetra_landigpage__agents_skills_react_best_practices_rules_server_parallel_fetching_parallel_data_fetching, kinetra_landigpage__agents_skills_react_best_practices_rules_server_parallel_nested_fetching_parallel_nested_fetching, kinetra_landigpage__agents_skills_react_best_practices_rules_server_cache_react_react_cache_dedup, kinetra_landigpage__agents_skills_react_best_practices_rules_server_cache_lru_cross_request_lru_cache, kinetra_landigpage__agents_skills_react_best_practices_rules_server_serialization_minimize_serialization, kinetra_landigpage__agents_skills_react_best_practices_rules_server_dedup_props_avoid_duplicate_serialization [INFERRED 0.85]
- **useEffectEvent / Stable Callback Refs Cluster** — _agents_skills_react_best_practices_rules_advanced_effect_event_deps_effect_events_not_in_deps, _agents_skills_react_best_practices_rules_advanced_event_handler_refs_event_handlers_in_refs, _agents_skills_react_best_practices_rules_advanced_use_latest_useeffectevent_stable_callback [INFERRED 0.85]
- **Vite Skill Reference Docs (Features, Plugin API, Environment, Rolldown)** — _agents_skills_vite_references_core_features_vite_features, _agents_skills_vite_references_core_plugin_api_vite_plugin_api, _agents_skills_vite_references_environment_api_environment_api, _agents_skills_vite_references_rolldown_migration_rolldown_migration [INFERRED 0.85]
- **Vite skill documentation set** — kinetra_landigpage__agents_skills_vite_skill_vite, kinetra_landigpage__agents_skills_vite_references_core_config_vite_configuration, kinetra_landigpage__agents_skills_vite_references_build_and_ssr_vite_build_and_ssr, kinetra_landigpage__agents_skills_vite_generation_vite_skill_generation_info [INFERRED 0.85]

## Communities (94 total, 61 thin omitted)

### Community 0 - "check-import-case.mjs"
Cohesion: 0.11
Nodes (14): files, hasExactCase(), isFile(), problems, projectDir, RESOLVE_SUFFIXES, resolveExact(), srcDir (+6 more)

### Community 1 - "App Routing & TV Layout"
Cohesion: 0.05
Nodes (48): react, react-router-dom, App(), ScreenSection(), PortfolioNav(), ContactChannel(), FAQChannel(), HomeChannel() (+40 more)

### Community 2 - "design_system.py"
Cohesion: 0.10
Nodes (13): build_design_tokens(), _css_font_family(), _detect_page_type(), _flatten_tokens(), format_page_override_md(), format_tokens_css(), format_tokens_dtcg(), _generate_intelligent_overrides() (+5 more)

### Community 3 - "Build Config & Deployment"
Cohesion: 0.08
Nodes (23): dependencies, react, react-dom, react-router-dom, devDependencies, oxlint, vite, @vitejs/plugin-react (+15 more)

### Community 5 - "Web Stack Search & Freshness"
Cohesion: 0.06
Nodes (13): _exact_stack_identifier(), _legacy_successor_guidance(), _passes_threshold(), _query_coverage(), search_stack(), _suggest_terms(), _valid_max_results(), TestDiagnosticsContracts (+5 more)

### Community 6 - "Data Validation Contracts"
Cohesion: 0.06
Nodes (44): read_rows(), TestAccessibilityGuidance, TestChartsTypographyAndIcons, TestCurrentReactGuidance, TestSemanticColors, TestGeneratedCatalogContract, _catalog_date(), _check_app_interface_contract() (+36 more)

### Community 7 - "React Best Practices Guide"
Cohesion: 0.09
Nodes (13): React Best Practices Guide (compiled AGENTS.md), Rules Build Pipeline, Rule File Naming Convention, Advanced Patterns, Bundle Size Optimization, Client-Side Data Fetching, Eliminating Waterfalls, JavaScript Performance (+5 more)

### Community 8 - "format_ascii_box"
Cohesion: 0.13
Nodes (9): ansi_ljust(), format_ascii_box(), add_wrapped(), wrap_text(), format_markdown(), hex_to_ansi(), _mode_support_labels(), section_header() (+1 more)

### Community 9 - "_TagCollector"
Cohesion: 0.17
Nodes (3): _parse(), _TagCollector, TestPreviewStructure

### Community 10 - "preview.py"
Cohesion: 0.13
Nodes (10): resolve_preview_locale(), _attr(), _css_color(), _css_font(), format_preview_html(), _format_ratio(), _google_fonts_href(), _text() (+2 more)

### Community 11 - "DesignSystemGenerator"
Cohesion: 0.05
Nodes (15): DesignSystemGenerator, _resolve_dial(), apply_decision_rules(), _object_without_duplicates(), parse_decision_rules(), _validate_action(), TestReasoningMatch, read_rows() (+7 more)

### Community 12 - "generate_design_system"
Cohesion: 0.11
Nodes (6): generate_design_system(), TestPersistence, DarkModeTokenTest, _parse_css_vars(), PersistTokenTest, TokenExportTest

### Community 13 - "_style_is_dark_primary"
Cohesion: 0.21
Nodes (4): _query_wants_dark(), _resolve_color_mode(), _style_is_dark_primary(), TestModeResolution

### Community 14 - "Vite Features & Plugin API"
Cohesion: 0.10
Nodes (24): Chunk Import Map Optimization, Vite Environment Variables (import.meta.env), Glob Import (import.meta.glob), Vite HMR API (import.meta.hot), Vite Features Reference, WebAssembly ESM Integration, Vite Plugin Client-Server Communication, Per-Environment vs Global Plugin Hooks (+16 more)

### Community 15 - "Node.js Backend Architecture"
Cohesion: 0.10
Nodes (3): UserController, UserRepository, UserService

### Community 16 - "BM25 Search & Tokenizer"
Cohesion: 0.18
Nodes (3): BM25, _suggest_identities(), TestTokenizer

### Community 17 - "search.py"
Cohesion: 0.17
Nodes (3): _write_persisted_file(), write_preview_html(), format_output()

### Community 19 - "_contrast_ratio"
Cohesion: 0.22
Nodes (5): _button_outline_text_color(), _contrast_ratio(), format_master_md(), _role_contrast(), TestPreviewContrast

### Community 23 - "_run_search"
Cohesion: 0.18
Nodes (4): _run_search(), TestPreviewCli, TestPreviewEscaping, TestPreviewNoScriptInjectionInCss

### Community 24 - "core.py"
Cohesion: 0.18
Nodes (8): _contains_phrase(), _exact_match_diagnostic(), _normalize(), _project_row(), _rewrite_query_for_domain(), _search_csv_detailed(), _stack_query_requests_legacy(), _stack_row_filter()

### Community 25 - "CSV Data Loading Helpers"
Cohesion: 0.19
Nodes (7): _domain_keywords(), _file_signature(), _get_bm25(), _load_csv(), _load_csv_snapshot(), _load_product_keywords(), _load_rows_or_empty()

### Community 27 - "_select_palette_for_mode"
Cohesion: 0.29
Nodes (3): _derive_dark_palette(), _select_palette_for_mode(), TestPaletteSelection

### Community 28 - "test_design_system_mode.py"
Cohesion: 0.20
Nodes (5): _palette_is_dark(), _relative_luminance(), _is_dark(), TestLuminance, TestPreviewDarkMode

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

## Knowledge Gaps
- **44 isolated node(s):** `oxlint`, `Focus Visible (WCAG 2.4.7)`, `WCAG POUR Principles`, `Target Size Minimum 24x24 CSS px (WCAG 2.5.8)`, `Vite Skill Generation Info` (+39 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 322 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **61 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `search()` connect `Search Domain Tests` to `design_system.py`, `UI/UX Skill Core & Tests`, `Web Stack Search & Freshness`, `Data Validation Contracts`, `preview.py`, `DesignSystemGenerator`, `BM25 Search & Tokenizer`, `search.py`, `Domain Detection Tests`, `core.py`, `CSV Data Loading Helpers`, `test_core.py`, `Style Taxonomy Tests`, `Form UX Row Tests`, `RTL Filter Tests`, `Row Identity Resolution`, `Map Guidance Tests`, `RTL Data Contract Tests`, `IME Guidance Tests`, `RTL Level Normalization`, `Style Search Destination`, `RTL Row Filtering`?**
  _High betweenness centrality (0.062) - this node is a cross-community bridge._
- **Are the 6 inferred relationships involving `DesignSystemGenerator` (e.g. with `TestReasoningMatch` and `TestReasoningContract`) actually correct?**
  _`DesignSystemGenerator` has 6 INFERRED edges - model-reasoned connections that need verification._
- **What connects `oxlint`, `Focus Visible (WCAG 2.4.7)`, `WCAG POUR Principles` to the rest of the system?**
  _44 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `check-import-case.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.10822510822510822 - nodes in this community are weakly interconnected._
- **Why does `DesignSystemGenerator` connect `DesignSystemGenerator` to `design_system.py`, `UI/UX Skill Core & Tests`, `format_ascii_box`, `preview.py`, `generate_design_system`, `test_design_system_mode.py`, `test_core.py`?**
  _High betweenness centrality (0.045) - this node is a cross-community bridge._
- **Should `App Routing & TV Layout` be split into smaller, more focused modules?**
  _Cohesion score 0.05253077975376197 - nodes in this community are weakly interconnected._
- **Why does `generate_design_system()` connect `generate_design_system` to `design_system.py`, `format_ascii_box`, `_TagCollector`, `DesignSystemGenerator`, `search.py`, `_contrast_ratio`, `_run_search`, `test_design_system_mode.py`, `test_core.py`?**
  _High betweenness centrality (0.026) - this node is a cross-community bridge._