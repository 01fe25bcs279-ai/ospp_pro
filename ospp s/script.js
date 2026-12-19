
"use strict";

// Available kernel modules and dependencies
const modules = {
    storage_core: [],
    disk_driver: ["storage_core"],
    usb_core: [],
    usb_storage: ["usb_core", "storage_core"],
    network_core: [],
    wifi_driver: ["network_core"]
};

// Store loaded modules
let loadedModules = [];

// Get HTML elements
const moduleSelect = document.getElementById("moduleSelect");
const availableModules = document.getElementById("availableModules");
const loadedModulesDisplay = document.getElementById("loadedModules");
const executionLog = document.getElementById("executionLog");

const loadBtn = document.getElementById("loadBtn");
const unloadBtn = document.getElementById("unloadBtn");
const listBtn = document.getElementById("listBtn");

// Initialize modules
function initializeModules() {

    for (let moduleName in modules) {
        const option = document.createElement("option");

        option.value = moduleName;
        option.textContent = moduleName;

        moduleSelect.appendChild(option);
    }

    displayAvailableModules();
    displayLoadedModules();
}

// Display available modules
function displayAvailableModules() {

    availableModules.innerHTML = "";

    for (let moduleName in modules) {

        const item = document.createElement("p");

        item.textContent = moduleName +
            " | Dependencies: " +
            (modules[moduleName].join(", ") || "None");

        availableModules.appendChild(item);
    }
}

// Display loaded modules
function displayLoadedModules() {

    loadedModulesDisplay.innerHTML = "";

    if (loadedModules.length === 0) {
        loadedModulesDisplay.textContent = "No modules loaded.";
        return;
    }

    loadedModules.forEach(moduleName => {

        const item = document.createElement("p");

        item.textContent = "✓ " + moduleName;

        loadedModulesDisplay.appendChild(item);
    });
}

// Display execution messages
function logMessage(message) {

    const entry = document.createElement("p");

    entry.textContent = message;

    executionLog.appendChild(entry);
}

// Clear log
function clearLog() {
    executionLog.innerHTML = "";
}

// Load module and dependencies
function loadModule(moduleName) {

    if (!moduleName) {
        logMessage("ERROR: Please select a module first.");
        return;
    }

    if (!Object.hasOwn(modules, moduleName)) {
        logMessage("ERROR: Invalid module selected.");
        return;
    }

    if (loadedModules.includes(moduleName)) {
        logMessage(moduleName + " is already loaded.");
        return;
    }

    logMessage("Starting module loading: " + moduleName);

    const dependencies = modules[moduleName];

    // Load dependencies first
    for (let dependency of dependencies) {

        if (!loadedModules.includes(dependency)) {

            loadedModules.push(dependency);

            logMessage("Dependency found: " + dependency);
            logMessage(dependency + " loaded successfully.");
        }
    }

    // Load selected module
    loadedModules.push(moduleName);

    logMessage(moduleName + " loaded successfully.");

    displayLoadedModules();
}

// Safely unload module
function unloadModule(moduleName) {

    if (!moduleName) {
        logMessage("ERROR: Please select a module first.");
        return;
    }

    if (!Object.hasOwn(modules, moduleName)) {
        logMessage("ERROR: Invalid module selected.");
        return;
    }

    if (!loadedModules.includes(moduleName)) {
        logMessage(moduleName + " is not currently loaded.");
        return;
    }

    // Check dependent modules
    const dependentModule = loadedModules.find(name =>
        modules[name].includes(moduleName)
    );

    if (dependentModule) {

        logMessage(
            "ERROR: Cannot unload " + moduleName +
            ". It is required by " + dependentModule + "."
        );

        return;
    }

    // Remove module
    loadedModules = loadedModules.filter(
        name => name !== moduleName
    );

    logMessage(moduleName + " unloaded successfully.");

    displayLoadedModules();
}

// Load button
loadBtn.addEventListener("click", function () {

    clearLog();

    loadModule(moduleSelect.value);
});

// Unload button
unloadBtn.addEventListener("click", function () {

    clearLog();

    unloadModule(moduleSelect.value);
});

// List button
listBtn.addEventListener("click", function () {

    clearLog();

    logMessage("Currently Loaded Modules:");

    if (loadedModules.length === 0) {

        logMessage("No modules are loaded.");

    } else {

        loadedModules.forEach(moduleName => {
            logMessage(moduleName);
        });
    }
});

// Start simulator
initializeModules();
