export type SoftwareProject = {
	slug: string;
	name: string;
	description: string;
	github?: string;
	website?: { url: string; label: string };
	download?: { url: string; label: string };
	screenshot?: { url: string; alt: string; width: number; height: number; caption: string };
	caseStudy?: { url: string; title: string; summary: string };
	highlights: string[];
	tags: string[];
};

export type SoftwareCategory = {
	slug: string;
	title: string;
	summary: string;
	intro: string;
	projects: SoftwareProject[];
};

export const softwareCategories: SoftwareCategory[] = [
	{
		slug: "hpc",
		title: "HPC & Data Tools",
		summary: "Software that helps researchers run, understand, and improve work on HPC systems.",
		intro: "I build practical software for researchers and HPC users: clearer job performance, simpler distributed setup, and faster ways to explore data and storage.",
		projects: [
			{
				slug: "hpc-dashboard",
				name: "HPC Dashboard",
				description: "A desktop app for inspecting CPU, memory, I/O, and GPU use in running and completed HPC jobs. Compare runs, check Gadi queue and project usage, and launch interactive sessions.",
				github: "https://github.com/greensh16/hpc_dashboard_public",
				website: { url: "https://hpc-dash.au", label: "HPC Dashboard website" },
				download: { url: "https://github.com/greensh16/hpc_dashboard_public/releases/latest", label: "Download HPC Dashboard" },
				screenshot: {
					url: "https://hpc-dash.au/images/dashboard-summary.png",
					alt: "HPC Dashboard showing CPU efficiency, wall time, node coverage, and resource totals for a recorded job.",
					width: 3016,
					height: 1894,
					caption: "HPC Dashboard’s summary view for a recorded job.",
				},
				highlights: [
					"Pin a baseline in Run Explorer and compare resource use across completed jobs.",
					"Check queue load, PBS jobs, and project accounting on Gadi before planning the next run.",
					"Request a PBS or Slurm interactive allocation and launch Jupyter from the app.",
				],
				tags: ["HPC", "Monitoring", "Desktop App"],
			},
			{
				slug: "logger-rs",
				name: "logger-rs",
				description: "A Rust telemetry collector that samples job resource use and writes it to NDJSON for analysis in HPC Dashboard.",
				github: "https://github.com/greensh16/logger-rs",
				website: { url: "https://hpc-dash.au/logger-rs/", label: "logger-rs website" },
				highlights: ["Collect resource measurements on each node and merge the summaries for the whole job.", "Use the collector on PBS/Gadi or Slurm/Setonix, where job telemetry has been tested. Available metrics vary by system.", "Write compact NDJSON records to shared storage for HPC Dashboard to read."],
				tags: ["Rust", "HPC", "Telemetry"],
			},
			{
				slug: "dask-setup",
				name: "dask_setup",
				description: "Helpers for starting and managing distributed Dask workloads on HPC systems, including PBS and Slurm clusters.",
				github: "https://github.com/21centuryweather/dask_setup",
				highlights: ["Set up a Dask client for distributed scientific analysis.", "Work with local, PBS, and Slurm cluster environments.", "Apply configuration and data I/O helpers for large workloads."],
				tags: ["Python", "Dask", "Distributed Computing"],
			},
			{
				slug: "zarr-dump",
				name: "zarr-dump",
				description: "A Rust command-line tool for quickly inspecting Zarr store metadata in a familiar NetCDF-style view.",
				github: "https://github.com/greensh16/zarr-dump",
				highlights: ["Inspect a Zarr store from the command line.", "See its groups, arrays, dimensions, and metadata at a glance.", "Get a readable overview before opening large datasets in code."],
				tags: ["Rust", "Zarr", "CLI"],
			},
			{
				slug: "rudu",
				name: "rudu",
				description: "A Rust-powered disk usage tool with parallel scanning and memory limits, designed to handle large and deep file systems.",
				github: "https://github.com/greensh16/rudu",
				caseStudy: {
					url: "/software/hpc/rudu/gadi-storage-stocktake/",
					title: "Gadi storage stocktake",
					summary: "See how the 21st Century Weather team uses rudu to turn shared storage scans into regularly updated reports.",
				},
				highlights: ["Scan large directory trees in parallel.", "Keep memory use bounded during deep scans.", "Find where storage is being used on shared systems."],
				tags: ["Rust", "CLI", "HPC"],
			},
			{
				slug: "xray-cs",
				name: "xray-cs",
				description: "A Rust linter that catches performance and resource configuration problems in scientific Python workflows on HPC systems.",
				github: "https://github.com/greensh16/xray-cs",
				website: { url: "https://github.com/greensh16/xray-cs/wiki", label: "xray-cs documentation" },
				highlights: ["Check Python scripts and Jupyter notebooks for pitfalls in xarray, Dask, NumPy, and scientific I/O.", "Check PBS or Slurm resource requests alongside the Python code they launch.", "Run the standalone binary on a cluster without loading a Python environment."],
				tags: ["Rust", "Python", "HPC"],
			},
		],
	},
	{
		slug: "research",
		title: "Research Software",
		summary: "Models, analysis libraries, and reusable tools for scientific research.",
		intro: "Models and analysis tools for atmospheric science, simulation data, and reproducible research.",
		projects: [
			{
				slug: "feilian-3d",
				name: "Feilian-3D",
				description: "A deep learning model that predicts three-dimensional urban wind fields from building geometry and the direction of incoming wind.",
				website: { url: "https://doi.org/10.5281/zenodo.18252581", label: "Archived release on Zenodo" },
				highlights: ["Use a 3D U-Net as a surrogate for computational fluid dynamics simulations of urban airflow.", "Condition predictions on wind direction with feature-wise linear modulation (FiLM).", "Train across multiple GPUs with PyTorch’s distributed data parallel training."],
				tags: ["Python", "Deep Learning", "Slurm", "HPC"],
			},
			{
				slug: "rusilo",
				name: "Rusilo",
				description: "A Rust library, Python package, and command-line tool for reading LLNL Silo simulation files, including PION snapshots.",
				github: "https://github.com/greensh16/rusilo",
				website: { url: "https://www.sgreen.au/rusilo/", label: "Rusilo documentation" },
				highlights: ["Read Silo files from Python, Rust, or the command line.", "Assemble multiblock grids and extract slices from simulation data.", "Plot snapshots from the PION simulation code."],
				tags: ["Rust", "Python", "Simulation"],
			},
			{
				slug: "trace",
				name: "TRACE / AtmosCodec",
				description: "Research on compressing MERRA-2 atmospheric reanalysis with a neural codec built for the data’s native global grid.",
				website: { url: "https://forum.access-hive.org.au/t/samuel-green-trace-transformer-reanalysis-atmospheric-compression-engine-for-merra2/6642", label: "Read the ACCESS Hive workshop abstract" },
				highlights: ["TRACE stands for Transformer Reanalysis Atmospheric Compression Engine.", "A Swin Transformer encodes relationships across both space and atmospheric variables.", "A learned entropy model helps pack the encoded data into a smaller representation."],
				tags: ["Climate", "Compression", "Deep Learning"],
			},
			{
				slug: "sea-breeze",
				name: "sea_breeze",
				description: "A Python library for identifying sea breeze events in atmospheric model output through diagnostics and object filtering.",
				github: "https://github.com/andrewbrown31/sea_breeze",
				highlights: ["Load and prepare atmospheric model data.", "Calculate diagnostics that identify potential sea breezes.", "Filter candidate events into sea breeze objects for analysis."],
				tags: ["Python", "Meteorology", "Climate"],
			},
			{
				slug: "front-detection",
				name: "FrontDetection",
				description: "A Python module for detecting weather fronts in xarray datasets, designed for use with gridded atmospheric model output.",
				github: "https://github.com/coecms/frontdetection",
				highlights: ["Detect cold, warm, and stationary fronts in gridded data.", "Work directly with xarray datasets.", "Use example notebooks to explore the detection workflow."],
				tags: ["Python", "xarray", "Meteorology"],
			},
			{
				slug: "atmosphere-cookbook",
				name: "Atmosphere-Cookbook",
				description: "A cookbook of recipes for analysing atmospheric model output, covering common workflows for climate and weather data processing.",
				github: "https://github.com/ACCESS-Community-Hub/atmosphere-cookbook",
				highlights: ["Explore practical recipes for atmospheric data analysis.", "Apply workflows to regional and global model output.", "Use examples as a starting point for new research tasks."],
				tags: ["Python", "Climate", "Tutorial"],
			},
			{
				slug: "cnn-atmospheric-rivers",
				name: "CNN-Atmospheric-Rivers",
				description: "A convolutional neural network for detecting atmospheric rivers in climate model output.",
				github: "https://github.com/coecms/CNN-Atmospheric-Rivers",
				highlights: ["Work through an atmospheric river detection tutorial.", "Train a convolutional neural network on map data.", "Classify whether a map contains an atmospheric river."],
				tags: ["Python", "Deep Learning", "Climate"],
			},
			{
				slug: "pypion",
				name: "PyPion",
				description: "A Python library for reading and analysing two- and three-dimensional PION simulation output.",
				github: "https://github.com/greensh16/PyPion",
				highlights: ["Read output from PION simulations in Python.", "Explore two- and three-dimensional simulation data.", "Build post-processing workflows around simulation results."],
				tags: ["Python", "Simulation", "Analysis"],
			},
			{
				slug: "qibt-rust",
				name: "qibt_rust",
				description: "A Rust tool for quasi-isentropic back-trajectory analysis using atmospheric data in Zarr and NetCDF formats.",
				github: "https://github.com/greensh16/qibt_rust",
				highlights: ["Calculate quasi-isentropic back trajectories.", "Work with atmospheric inputs in Zarr and NetCDF formats.", "Use a Rust implementation for research analysis workflows."],
				tags: ["Rust", "Atmosphere", "Trajectories"],
			},
			{
				slug: "runevis",
				name: "RuNeVis",
				description: "A Rust project for analysing and visualising scientific data stored in NetCDF files.",
				github: "https://github.com/greensh16/RuNeVis",
				highlights: ["Open scientific data in NetCDF files.", "Explore variables and data through analysis tools.", "Create visual views of research datasets."],
				tags: ["Rust", "NetCDF", "Visualisation"],
			},
		],
	},
	{
		slug: "fun",
		title: "Fun Projects",
		summary: "Side projects in software, hardware, weather, and astronomy.",
		intro: "Side projects for discovering code, working with MicroPython boards, and displaying weather and the night sky on LEDs.",
		projects: [
			{
				slug: "repo-radar",
				name: "repo-radar",
				description: "A self-hosted nightly digest for discovering GitHub repositories in areas you care about.",
				github: "https://github.com/greensh16/repo-radar",
				highlights: ["Find new repositories and spot projects gaining stars.", "Use feedback to tune future picks.", "Save interesting repositories with notes and export the list as Markdown."],
				tags: ["Python", "GitHub", "Self-hosted"],
			},
			{
				slug: "rupico",
				name: "rupico",
				description: "A Rust library, command-line tool, and desktop app for working with Raspberry Pi Pico and other MicroPython boards over USB serial.",
				github: "https://github.com/greensh16/rupico",
				website: { url: "https://github.com/greensh16/rupico/wiki", label: "rupico documentation" },
				download: { url: "https://github.com/greensh16/rupico/releases/latest", label: "Download rupico" },
				highlights: [
					"Find a connected board and browse, upload, or download its files.",
					"Sync project files using content hashes and flag files edited on both sides.",
					"Run scripts and see the board’s output from the terminal or desktop app.",
				],
				tags: ["Rust", "MicroPython", "Hardware"],
			},
			{
				slug: "climtime",
				name: "ClimTime",
				description: "A MicroPython weather visualiser for an LED matrix. Maps temperature to colour, wind speed to waveform height, and precipitation to animated effects using hourly weather data.",
				github: "https://github.com/greensh16/ClimTime",
				highlights: ["Turn hourly weather data into a changing LED timeline.", "Map temperature, wind, and precipitation to colour and motion.", "Run the display on a Galactic Unicorn with MicroPython."],
				tags: ["MicroPython", "LED Matrix", "IoT"],
			},
			{
				slug: "galactic-moon",
				name: "Galactic Moon",
				description: "A moon-position tracker that computes azimuth and altitude entirely on-device — no external API. Displays the moon's current sky position on an LED matrix using local astronomical math.",
				github: "https://github.com/greensh16/Galactic-Moon",
				highlights: ["Calculate the Moon's sky position on the device.", "Show azimuth and altitude on an LED matrix.", "Run the display without relying on an external astronomy API."],
				tags: ["MicroPython", "Astronomy", "LED Matrix"],
			},
		],
	},
];
