export type SoftwareProject = {
	slug: string;
	name: string;
	description: string;
	github: string;
	website?: { url: string; label: string };
	download?: { url: string; label: string };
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
				description: "A desktop dashboard for inspecting HPC job performance, including CPU, memory, I/O, and GPU use, with practical recommendations for future runs.",
				github: "https://github.com/greensh16/hpc_dashboard_public",
				website: { url: "https://hpc-dash.au", label: "HPC Dashboard website" },
				download: { url: "https://github.com/greensh16/hpc_dashboard_public/releases/latest", label: "Download HPC Dashboard" },
				highlights: ["Explore resource use from HPC jobs in a desktop interface.", "Review CPU, memory, I/O, and GPU telemetry together.", "Use the results to make better resource requests for future jobs."],
				tags: ["HPC", "Monitoring", "Desktop App"],
			},
			{
				slug: "logger-rs",
				name: "logger-rs",
				description: "A Rust telemetry collector that samples job resource use and writes it to NDJSON for analysis in HPC Dashboard.",
				github: "https://github.com/greensh16/logger-rs",
				website: { url: "https://hpc-dash.au", label: "HPC Dashboard website" },
				highlights: ["Collect resource measurements while an HPC job runs.", "Write compact NDJSON records for later analysis.", "Provide the telemetry used by HPC Dashboard."],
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
				highlights: ["Scan large directory trees in parallel.", "Keep memory use bounded during deep scans.", "Find where storage is being used on shared systems."],
				tags: ["Rust", "CLI", "HPC"],
			},
		],
	},
	{
		slug: "research",
		title: "Research Software",
		summary: "Models, analysis libraries, and reusable tools for scientific research.",
		intro: "Open source models and analysis tools for atmospheric science, simulation data, and reproducible research.",
		projects: [
			{
				slug: "feilian-3d",
				name: "Feilian-3D",
				description: "A 3D U-Net for predicting wind speed fields, with distributed training, physics-informed loss functions, and support for AMD GPUs on HPC systems.",
				github: "https://github.com/greensh16/feilian-3d",
				highlights: ["Predict three-dimensional wind speed fields from building layouts.", "Train with a 3D U-Net and physics-informed loss functions.", "Run distributed experiments with Slurm and AMD GPUs."],
				tags: ["Python", "Deep Learning", "Slurm", "HPC"],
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
		summary: "Small hardware experiments that make science playful and visible.",
		intro: "Curiosity driven builds with microcontrollers, LED matrices, weather, and the night sky.",
		projects: [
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
