/*global define, brackets */

define(function (require, exports, module) {
    "use strict";

    const AppInit = brackets.getModule("utils/AppInit");

    let observer = null;
    let updateScheduled = false;

    function getWorkingFiles() {
        return [...document.querySelectorAll(
            "#working-set-list-container li"
        )].filter(li =>
            li.querySelector(".baseName") &&
            li.querySelector(".extension")
        );
    }

    function getFileInfo(li) {
        const base = li.querySelector(".baseName");
        const ext = li.querySelector(".extension");
        const directory = li.querySelector(".directory");

        if (!base || !ext) {
            return null;
        }

        const fullPath = base.getAttribute("title");

        if (!fullPath) {
            return null;
        }

        return {
            li,
            directory,
            fullPath,
            filename: base.textContent + ext.textContent,
            folderPath: fullPath.substring(
                0,
                fullPath.lastIndexOf("/")
            )
        };
    }

    function getDistinguishingPaths(files) {
        const paths = files.map(file =>
            file.folderPath.split("/").filter(Boolean)
        );

        let depth = 1;

        while (depth < 20) {
            const labels = paths.map(parts =>
                parts.slice(-depth).join("/")
            );

            if (new Set(labels).size === labels.length) {
                return labels;
            }

            depth++;
        }

        return paths.map(parts => parts.join("/"));
    }

    function updateWorkingFiles() {
        const files = getWorkingFiles()
            .map(getFileInfo)
            .filter(Boolean);

        const groups = new Map();

        files.forEach(file => {
            if (!groups.has(file.filename)) {
                groups.set(file.filename, []);
            }

            groups.get(file.filename).push(file);
        });

        groups.forEach(group => {
            if (group.length === 1) {
                const file = group[0];

                if (file.directory) {
                    file.directory.textContent = "";
                    file.directory.style.display = "none";
                }

                return;
            }

            const paths = getDistinguishingPaths(group);

            group.forEach((file, index) => {
                if (!file.directory) {
                    return;
                }

                file.directory.textContent =
                    " — " + paths[index];

                file.directory.style.display = "";
                file.directory.classList.add(
                    "brackets-working-files-path"
                );
            });
        });
    }

    function scheduleUpdate() {
        if (updateScheduled) {
            return;
        }

        updateScheduled = true;

        requestAnimationFrame(() => {
            updateScheduled = false;
            updateWorkingFiles();
        });
    }

    AppInit.appReady(function () {
        console.log(
            "[Brackets Working Files] v0.2.0 initialized."
        );


        observer = new MutationObserver(scheduleUpdate);

        const container = document.querySelector(
            "#working-set-list-container"
        );

        if (!container) {
            console.warn(
                "[Brackets Working Files] Working Files container not found."
            );
            return;
        }

        observer.observe(container, {
            childList: true,
            subtree: true,
            characterData: true
        });

        updateWorkingFiles();
    });
});
