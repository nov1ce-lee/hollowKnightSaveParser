(function (window) {
    const FISH = window.SEA_OF_SORROW_FISH || [];
    const LURES = ["普通饵", "熔岩饵", "蓝血饵"];
    const LURE_LABELS = {
        "普通饵": "普通饵",
        "熔岩饵": "熔岩饵",
        "蓝血饵": "生命血饵"
    };
    const DIFFICULTY_ORDER = { "简单": 0, "普通": 1, "困难": 2 };
    const STORAGE_PREFIX = "hksp_sea_of_sorrow_v1:";

    const COMPLETION_ITEMS = [
        { id: "saltpillo", name: "盐爆弹", toolNames: ["Dustpilo", "Saltpilo", "Saltpillo"], route: "在清道夫要塞继续探索后取得。" },
        { id: "linecaster", name: "投线器", toolNames: ["Linecaster", "Linecaster Lure & Net", "Linecaster Lures & Net"], route: "在盐沫庄园找到盐仆斯克拉奇，接取「捕捞者仪式」时获得。" },
        { id: "saltSatchel", name: "盐袋", toolNames: ["Salt Satchel"], route: "完成纺络湾祈愿「取回斯奎布拟饵」，交回 4 个拟饵。" },
        { id: "deepPearl", name: "深海珍珠", toolNames: ["Deep Pearl"], route: "取得生命血饵后，前往溺亡海渊深处探索。" },
        { id: "trextant", name: "寻宝仪", toolNames: ["Treasure Tracker", "Trextant", "TREASURE_TRACKER"], saveFlags: ["PurchasedBayTreasureTracker"], route: "在纺络湾向斯葵购买，价格为 350 念珠。" },
        { id: "seafarerCrest", name: "航海者纹章", crestNames: ["Seafarer", "Seafarer Crest"], saveFlags: ["GotSeafarerCrest"], route: "推进纺络湾主线，在尖滩礁附近继续探索。" },
        { id: "evolvedSeafarerCrest", name: "进化的航海者纹章", crestNames: ["Seafarer_v2", "Seafarer v2", "Seafarer Crest v2"], saveFlags: ["EvolvedSeafarerCrest", "upgradedSeafarerCrest", "SeafarerV2Crest"], route: "完成悲恸之海主线后，留意后续的纹章变化。" }
    ];

    const WISHES = [
        { id: "forgottenSea", name: "失落之海", group: "entry", saveNames: ["The Forgotten Sea", "Forgotten Sea", "Courier Bay Access", "失落之海"], saveStages: [["Courier Bay Access Pre"], ["Courier Bay Access"], ["Courier Bay Access Pt2"]], route: "跟随钟心镇新出现的祈愿提示，找到前往纺络湾的道路。" },
        { id: "strengthOfSea", name: "大海的力量", group: "main", saveNames: ["Strength of the Sea", "大海的力量"], saveStages: [["Bay Crest"], ["Bay Crest Pt2"], ["Bay Crest Pt3"]], route: "在纺络湾推进主线，沿岛屿航路继续探索。" },
        { id: "mercy", name: "济困扶危", saveNames: ["Bay Donation 1", "Mercy for the Scoured", "济困扶危", "怜悯受掠者"], route: "向纺络湾祈愿墙捐赠 360 念珠。" },
        { id: "eggs", name: "格罗尔蛋采集", saveNames: ["Bay Gull Eggs", "Egg Gathering", "格罗尔蛋采集", "收集格罗尔蛋"], route: "收集 6 枚格罗尔蛋并交回祈愿墙。" },
        { id: "jigs", name: "取回斯奎布拟饵", saveNames: ["Retrieve Fishing Hooks", "Retrieve Squib Jigs", "取回斯奎布拟饵", "寻回鱿鳍拟饵"], route: "在纺络湾与周边岛屿找齐 4 个拟饵并交回祈愿墙。" },
        { id: "bugs", name: "漂流虫", saveNames: ["Obtain Lightning Shield", "Bugs Adrift", "漂流虫"], route: "留意海湾居民提供的线索，并前往周边海域调查。" },
        { id: "baySupplies", name: "纺络湾补给", saveNames: ["Courier Delivery Bay", "Pharloom Bay Supplies", "纺络湾补给"], route: "把补给送给纺络湾的布拉克。" },
        { id: "reelersRite", name: "捕捞者仪式", saveNames: ["Bay Linecaster", "Reeler's Rite", "Reelers' Rite", "Reeler’s Rite", "垂钓者之礼", "捕捞者仪式"], route: "使用投线器捕获 12 种不同水生虫，再交给盐仆斯克拉奇。" },
        { id: "abersham", name: "贪得无厌的阿伯沙姆", saveNames: ["Abersham the Insatiable", "贪得无厌的阿伯沙姆"], saveStages: [["Giant Gull Hunt Pre"], ["Giant Gull Hunt"]], route: "完成纺络湾后续开放的狩猎祈愿。" },
        { id: "rebuildingBay", name: "重建纺络湾", saveNames: ["Bay Donation 2", "Rebuilding the Bay", "重建纺络湾"], route: "留意祈愿墙后续出现的海湾重建祈愿。" },
        { id: "seaOfSorrow", name: "悲恸之海", group: "main", saveNames: ["Sea of Sorrow", "BAY_FINAL_TREASURE", "悲恸之海", "悲恸之海主线"], saveStages: [["Bay Final Treasure Pre"], ["Bay Final Treasure"], ["Bay Final Treasure 2"], ["Bay Final Treasure Final"]], route: "推进纺络湾主线，按祈愿提示继续前往远海。" }
    ];

    const ROUTE_STEPS = [
        { title: "留意新的祈愿与航路", detail: "从钟心镇的祈愿提示开始，探索新开放的海湾区域。", spoiler: "在钟心镇接取「失落之海」，与蒂普和皮尔交谈后前往纺络湾。" },
        { title: "探索周边岛屿", detail: "沿着可用的航线探索；途中发现的收集目标可以顺路完成。", spoiler: "完成「大海的力量」相关探索，留意尖滩礁的钟谜题、劫掠者堡垒和航海者纹章。" },
        { title: "回访居民与祈愿墙", detail: "新的主线节点可能带来后续祈愿，记得回到熟悉的地点看看。", spoiler: "完成海湾突袭相关进度后，回纺络湾查看祈愿墙，并与相关角色交谈。" },
        { title: "逐步完成水生虫图鉴", detail: "不同水域使用的鱼饵不同；捕获新种类后再回访相关角色。", spoiler: "投线器可在盐沫庄园获得。12、22、36 种分别对应祈愿/鱼饵/房间钥匙等进度；60 种完成图鉴。" },
        { title: "继续推进远海主线", detail: "按游戏中的祈愿目标前进，遇到暂时无法抵达的区域时先探索其他岛屿。", spoiler: "与米戈交谈开启「悲恸之海」后，按目标探索溺亡海渊、达因提卢斯号与孵育崖。" },
        { title: "核对剩余完成度", detail: "若扩展完成度尚未满，逐项检查本页的工具和纹章；钓鱼图鉴单独统计。", spoiler: "7 个完成度点由 5 件工具、航海者纹章及其进化组成。隐藏首领与 60 种图鉴不计入这 7 点。" }
    ];

    const state = {
        save: null,
        fullJson: null,
        fileName: "",
        manual: { fish: [], completion: [], wishes: [] },
        autoFish: new Set(),
        fishReadCounts: { deposited: 0, collectables: 0 },
        autoCompletion: new Set(),
        autoWishes: new Map(),
        filters: { query: "", lure: "", difficulty: "", area: "", sort: "bait", catchState: "" }
    };
    const mapViewerState = { scale: 1, x: 0, y: 0, dragging: false, pointerId: null, startX: 0, startY: 0, originX: 0, originY: 0 };
    let mapViewerLastFocus = null;
    let mapViewerPreviousOverflow = "";

    const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[char]));

    const normalize = (value) => String(value ?? "").trim().toLowerCase();
    const normalizeGameName = (value) => normalize(value).replace(/[’‘]/g, "'").replace(/\s+/g, " ");

    function fieldValue(value, fieldNames) {
        if (!value || typeof value !== "object") return undefined;
        const wanted = new Set(fieldNames.map((name) => name.toLowerCase()));
        const found = Object.keys(value).find((name) => wanted.has(name.toLowerCase()));
        return found === undefined ? undefined : value[found];
    }

    function storageKey(fileName) {
        const slot = String(fileName || "无存档").replace(/[^\w.-]/g, "_").slice(0, 100);
        return STORAGE_PREFIX + slot;
    }

    function readManual(fileName) {
        try {
            const existing = window.localStorage.getItem(storageKey(fileName));
            const fallback = fileName ? window.localStorage.getItem(storageKey("")) : null;
            const saved = JSON.parse(existing || fallback || "{}");
            return {
                fish: Array.isArray(saved.fish) ? saved.fish : [],
                completion: Array.isArray(saved.completion) ? saved.completion : [],
                wishes: Array.isArray(saved.wishes) ? saved.wishes.map((id) => id === "story" ? "seaOfSorrow" : id) : []
            };
        } catch (_) {
            return { fish: [], completion: [], wishes: [] };
        }
    }

    function writeManual() {
        try {
            window.localStorage.setItem(storageKey(state.fileName), JSON.stringify(state.manual));
        } catch (_) { /* Private browsing or storage quota: this session still works. */ }
    }

    function saveEntries(container) {
        if (Array.isArray(container)) return container;
        if (!container || typeof container !== "object") return [];
        const list = fieldValue(container, ["savedData", "list", "items", "entries", "serializedList"]);
        if (Array.isArray(list)) return list;
        return Object.entries(container)
            .filter(([, value]) => value && typeof value === "object")
            .map(([name, data]) => ({ Name: name, Data: data }));
    }

    function findFieldValues(roots, fieldNames) {
        const wanted = new Set(fieldNames);
        const values = [];
        const visited = new WeakSet();
        const visit = (value, insideReelbugContainer = false) => {
            if (!value || typeof value !== "object" || visited.has(value)) return;
            visited.add(value);
            if (Array.isArray(value)) {
                value.forEach((item) => visit(item, insideReelbugContainer));
                return;
            }
            Object.entries(value).forEach(([key, child]) => {
                const normalizedKey = key.toLowerCase();
                const reelbugContext = insideReelbugContainer || normalizedKey.includes("reelbug");
                const fishRecordField = normalizedKey.includes("reelbug") && /(deposited|caught|collected|inventory|catch)/.test(normalizedKey);
                const nestedDepositedList = insideReelbugContainer && normalizedKey === "deposited";
                if (wanted.has(normalizedKey) || fishRecordField || nestedDepositedList) values.push(child);
                visit(child, reelbugContext);
            });
        };
        roots.forEach((root) => visit(root));
        return values;
    }

    function findEntryArrays(containers) {
        const arrays = [];
        const visited = new WeakSet();
        const listKeys = new Set(["saveddata", "list", "items", "entries"]);
        const visit = (value) => {
            if (!value || typeof value !== "object" || visited.has(value)) return;
            visited.add(value);
            if (Array.isArray(value)) {
                arrays.push(value);
                return;
            }
            Object.entries(value).forEach(([key, child]) => {
                if (Array.isArray(child) && listKeys.has(key.toLowerCase())) arrays.push(child);
                else visit(child);
            });
        };
        containers.forEach(visit);
        return arrays;
    }

    function fishEntryName(item) {
        if (typeof item === "string") return item;
        const data = fieldValue(item, ["Data"]) || {};
        return fieldValue(item, ["Name", "FishName", "ReelbugName", "Value"]) || fieldValue(data, ["Name", "FishName", "ReelbugName", "Value"]) || "";
    }

    function fishEntryHasAmount(item) {
        if (!item || typeof item !== "object") return true;
        const data = fieldValue(item, ["Data"]) || {};
        const amounts = [fieldValue(data, ["Amount"]), fieldValue(item, ["Amount"])]
            .filter((value) => value !== undefined && value !== null)
            .map(Number);
        return amounts.length ? amounts.some((amount) => Number.isFinite(amount) && amount > 0) : true;
    }

    function collectCaughtFish(save, fullJson) {
        const caughtNames = new Set();
        const roots = [...new Set([save, fullJson, fullJson?.playerData].filter((value) => value && typeof value === "object"))];

        // ReelbugsDeposited is the game's recorded catch list. It may sit at different depths in the save.
        const depositedEntries = [...new Set(findFieldValues(roots, ["reelbugsdeposited", "reelbugscaught", "reelbugscollected", "reelbuginventory"])
            .flatMap((container) => findEntryArrays([container]).flat()))];
        depositedEntries.forEach((item) => {
            const name = fishEntryName(item);
            if (name) caughtNames.add(normalize(name));
        });

        // Caught Reelbugs also appear as positive-amount entries under Collectables.
        const collectableEntries = [...new Set(findFieldValues(roots, ["collectables"])
            .flatMap((container) => findEntryArrays([container]).flat()))];
        collectableEntries.forEach((item) => {
            const name = fishEntryName(item);
            if (name && fishEntryHasAmount(item)) caughtNames.add(normalize(name));
        });

        state.fishReadCounts = { deposited: depositedEntries.length, collectables: collectableEntries.length };

        return new Set(FISH.filter((fish) => caughtNames.has(normalize(fish.saveName))).map((fish) => fish.id));
    }

    function boolValue(value) {
        return value === true || value === 1 || ["true", "1"].includes(String(value ?? "").trim().toLowerCase());
    }

    function persistentBoolSet(fullJson) {
        const root = fieldValue(fullJson, ["sceneData"]) || {};
        const source = fieldValue(root, ["persistentBools", "persistentBoolItems"]);
        const list = fieldValue(source, ["serializedList"]) || source;
        const found = new Set();
        if (!Array.isArray(list)) return found;
        list.forEach((entry) => {
            const id = fieldValue(entry, ["id", "name"]);
            const value = fieldValue(entry, ["value", "activated"]);
            if (id && boolValue(value)) found.add(normalize(id));
        });
        return found;
    }

    function getAutoCompletion(save, fullJson) {
        const found = new Set();
        if (!save) return found;

        const tools = new Map(saveEntries(fieldValue(save, ["Tools"])).map((item) => [normalize(fieldValue(item, ["Name"])), fieldValue(item, ["Data"]) || {}]));
        const crests = new Map(saveEntries(fieldValue(save, ["ToolEquips", "Crests"])).map((item) => [normalize(fieldValue(item, ["Name"])), fieldValue(item, ["Data"]) || {}]));
        const sceneBools = persistentBoolSet(fullJson);

        COMPLETION_ITEMS.forEach((item) => {
            let done = false;
            if (item.toolNames) {
                done = done || item.toolNames.some((name) => boolValue(fieldValue(tools.get(normalize(name)), ["IsUnlocked", "Unlocked"])));
            }
            if (item.crestNames) {
                done = done || item.crestNames.some((name) => boolValue(fieldValue(crests.get(normalize(name)), ["IsUnlocked", "Unlocked"])));
            }
            if (item.saveFlags) {
                done = done || item.saveFlags.some((flag) =>
                    boolValue(fieldValue(save, [flag, flag.charAt(0).toLowerCase() + flag.slice(1)])) || sceneBools.has(normalize(flag))
                );
            }
            if (done) found.add(item.id);
        });
        return found;
    }

    function getAutoWishes(save) {
        const records = saveEntries(fieldValue(save, ["QuestCompletionData"]));
        return new Map(WISHES.map((wish) => {
            const findRecord = (names) => records.find((entry) => {
                const data = fieldValue(entry, ["Data"]) || {};
                const name = fieldValue(entry, ["Name", "Id", "Key"]) ?? fieldValue(data, ["Name", "Id", "Key"]);
                return names.some((candidate) => normalizeGameName(candidate) === normalizeGameName(name));
            });

            const recordStatus = (record) => {
                if (!record) return "unknown";
                const data = fieldValue(record, ["Data"]) || record;
                const completed = fieldValue(data, ["IsCompleted", "Completed"]);
                const active = fieldValue(data, ["IsActive", "IsAccepted", "IsStarted", "Active"]);
                if (boolValue(completed)) return "completed";
                if (boolValue(active)) return "active";
                if (completed !== undefined || active !== undefined) return "incomplete";
                return "unknown";
            };

            if (Array.isArray(wish.saveStages) && wish.saveStages.length) {
                const stages = wish.saveStages.map((names) => recordStatus(findRecord(names)));
                const completedStages = stages.filter((status) => status === "completed").length;
                const matched = stages.some((status) => status !== "unknown");
                const directRecord = matched ? null : findRecord(wish.saveNames || []);
                if (directRecord) {
                    const status = recordStatus(directRecord);
                    return [wish.id, { status, matched: true, completedStages: status === "completed" ? stages.length : 0, totalStages: stages.length }];
                }
                const status = completedStages === stages.length
                    ? "completed"
                    : stages.some((stage) => stage === "active") || completedStages > 0
                        ? "active"
                        : matched ? "incomplete" : "unknown";
                return [wish.id, { status, matched, completedStages, totalStages: stages.length }];
            }

            const record = findRecord(wish.saveNames || []);
            const status = recordStatus(record);
            return [wish.id, { status, matched: !!record, completedStages: status === "completed" ? 1 : 0, totalStages: record ? 1 : 0 }];
        }));
    }

    function hasManual(kind, id) {
        return state.manual[kind].includes(id);
    }

    function isChecked(kind, id, autoSet) {
        return autoSet.has(id) || hasManual(kind, id);
    }

    function totalCaught() {
        return FISH.reduce((count, fish) => count + (isChecked("fish", fish.id, state.autoFish) ? 1 : 0), 0);
    }

    function completionCount() {
        return COMPLETION_ITEMS.reduce((count, item) => count + (isChecked("completion", item.id, state.autoCompletion) ? 1 : 0), 0);
    }

    function wishesCount() {
        return WISHES.reduce((count, wish) => count + (state.autoWishes.get(wish.id)?.status === "completed" || hasManual("wishes", wish.id) ? 1 : 0), 0);
    }

    function wishProgressCounts() {
        return WISHES.reduce((counts, wish) => {
            const status = state.autoWishes.get(wish.id)?.status || "unknown";
            if (status === "completed" || hasManual("wishes", wish.id)) counts.completed++;
            else if (status === "active") counts.active++;
            else if (status === "incomplete") counts.incomplete++;
            else counts.unknown++;
            return counts;
        }, { completed: 0, active: 0, incomplete: 0, unknown: 0 });
    }

    function mainWishCount() {
        return WISHES.filter((wish) => wish.group === "main" && (state.autoWishes.get(wish.id)?.status === "completed" || hasManual("wishes", wish.id))).length;
    }

    function setManual(kind, id, value) {
        const values = new Set(state.manual[kind]);
        if (value) values.add(id);
        else values.delete(id);
        state.manual[kind] = [...values];
        writeManual();
    }

    function markRows(rows, kind, autoSet) {
        return rows.map((item) => {
            const wishState = kind === "wishes" ? (state.autoWishes.get(item.id) || { status: "unknown" }) : null;
            const automatic = kind === "wishes" ? wishState.status === "completed" : autoSet.has(item.id);
            const manual = hasManual(kind, item.id);
            const checked = automatic || manual;
            let statusText = automatic ? "存档已完成" : manual ? "手动记录" : "待确认";
            let statusClass = automatic ? "auto" : manual ? "manual" : "pending";
            if (kind === "completion" && !automatic && !manual && state.save) statusText = "存档未检测到";
            if (kind === "wishes" && !automatic && !manual) {
                if (wishState.status === "active") { statusText = "进行中"; statusClass = "active"; }
                else if (wishState.status === "incomplete") { statusText = "未完成"; statusClass = "pending"; }
                else if (wishState.matched) { statusText = "待确认"; statusClass = "pending"; }
            }
            const fieldId = `${kind}-${item.id}`;
            const groupLabel = kind === "completion" ? "计入扩展完成度 1%" : item.group === "main" ? "主线祈愿" : item.group === "entry" ? "入口祈愿" : "扩展祈愿";
            const stageLabel = wishState?.totalStages > 1 ? ` · ${wishState.completedStages}/${wishState.totalStages} 阶段` : "";
            return `<article class="sos-check-row ${checked ? "is-done" : ""}">
                <div class="sos-check-main">
                    <input id="${escapeHtml(fieldId)}" type="checkbox" data-kind="${kind}" data-id="${escapeHtml(item.id)}" aria-label="${escapeHtml(item.name)}完成情况" ${checked ? "checked" : ""} ${automatic ? "disabled" : ""}>
                    <label for="${escapeHtml(fieldId)}" class="sos-check-copy"><strong>${escapeHtml(item.name)}</strong><small>${groupLabel}${stageLabel}</small></label>
                    <span class="sos-source-tag ${statusClass}">${statusText}</span>
                </div>
                <details class="sos-row-hint"><summary>查看提示</summary><p>${escapeHtml(item.route)}</p></details>
            </article>`;
        }).join("");
    }

    function render() {
        const host = document.getElementById("seaOfSorrowPanel");
        if (!host) return;

        const previousScrollY = window.scrollY;
        const activeElement = document.activeElement;
        const focusedControl = host.contains(activeElement) && activeElement.matches("[data-kind][data-id]")
            ? { kind: activeElement.dataset.kind, id: activeElement.dataset.id }
            : host.contains(activeElement) && activeElement.matches("button[data-action]")
                ? { action: activeElement.dataset.action }
                : null;

        state.manual = readManual(state.fileName);
        state.autoFish = collectCaughtFish(state.save, state.fullJson);
        state.autoCompletion = getAutoCompletion(state.save, state.fullJson);
        state.autoWishes = getAutoWishes(state.save || {});

        const fishCount = totalCaught();
        const percentCount = completionCount();
        const wishCounts = wishProgressCounts();
        const mainCount = mainWishCount();
        const mainWishTotal = WISHES.filter((wish) => wish.group === "main").length;
        const manualFishCount = FISH.filter((fish) => hasManual("fish", fish.id) && !state.autoFish.has(fish.id)).length;
        const baseResult = state.save && window.SaveCalculator && window.GAMES?.silksong
            ? window.SaveCalculator.calculateCompletion(state.save, window.GAMES.silksong, state.fullJson).total
            : null;
        const overall = baseResult === null ? null : baseResult + percentCount;
        const progressNote = state.save
            ? `当前存档：${escapeHtml(state.fileName || "丝之歌存档")} · 完成度自动识别 ${state.autoCompletion.size}/7 · 水生虫识别 ${state.autoFish.size}/${FISH.length} · 主线祈愿 ${mainCount}/${mainWishTotal} · 已收录祈愿 ${wishCounts.completed}/${WISHES.length} 已完成，${wishCounts.active} 进行中，${wishCounts.unknown} 项待确认`
            : "解析存档后自动同步完成度、祈愿与水生虫记录；也可以先使用手动图鉴";

        host.innerHTML = `
            <div class="sos-hero">
                <div class="sos-hero-head">
                    <div class="sos-hero-intro">
                        <div class="sos-kicker">空洞骑士：丝之歌 · 悲恸之海</div>
                        <h2>悲恸之海</h2>
                        <p>查看扩展完成度、祈愿进度与水生虫图鉴。默认只展示状态和简要提示，具体地点与剧情线索可按需展开。</p>
                    </div>
                    <div class="sos-total-progress">
                        <span>丝之歌总完成度</span>
                        <strong>${overall === null ? "—" : `${overall}`}<small> / 107%</small></strong>
                        <div class="sos-total-track"><i style="width:${overall === null ? 0 : Math.min(100, overall / 107 * 100)}%"></i></div>
                        <small>${baseResult === null ? "解析存档后显示本体与扩展完成度" : `本体 ${baseResult}% + 悲恸之海 ${percentCount}%`}</small>
                    </div>
                </div>
                <div class="sos-hero-note">${progressNote}</div>
            </div>

            <div class="sos-overview">
                <article class="sos-stat-card accent">
                    <span>扩展完成度</span><strong>${percentCount}<small> / 7%</small></strong>
                    <div class="sos-progress"><i style="width:${percentCount / 7 * 100}%"></i></div>
                    <small>5 件工具、1 枚纹章及其进化，各计 1%</small>
                </article>
                <article class="sos-stat-card">
                    <span>主线祈愿</span><strong>${mainCount}<small> / ${mainWishTotal} 项</small></strong>
                    <div class="sos-progress"><i style="width:${mainWishTotal ? mainCount / mainWishTotal * 100 : 0}%"></i></div>
                    <small>${state.save ? `${wishCounts.active} 项进行中 · ${wishCounts.unknown} 项待确认` : "解析存档后显示主线祈愿状态"}</small>
                </article>
                <article class="sos-stat-card">
                    <span>水生虫图鉴</span><strong>${fishCount}<small> / ${FISH.length} 种</small></strong>
                    <div class="sos-progress"><i style="width:${FISH.length ? fishCount / FISH.length * 100 : 0}%"></i></div>
                    <small>${state.autoFish.size} 种存档识别 · ${manualFishCount} 种手动记录</small>
                </article>
            </div>

            <section class="sos-section">
                <div class="sos-section-head"><div><span class="sos-kicker">7 项完成度</span><h3>悲恸之海完成度项目</h3></div><span class="sos-section-count">${percentCount} / 7</span></div>
                <p class="sos-help">每项计入 1%。存档匹配成功会标为「存档已完成」；其他项目可手动补记。</p>
                <div class="sos-check-grid">${markRows(COMPLETION_ITEMS, "completion", state.autoCompletion)}</div>
            </section>

            <section class="sos-section">
                <div class="sos-section-head"><div><span class="sos-kicker">祈愿进度</span><h3>旅程与海湾祈愿</h3></div><span class="sos-section-count">${wishesCount()} / ${WISHES.length} 已完成</span></div>
                <p class="sos-help">存档可区分已完成、进行中与未完成。没有对应任务记录时显示「待确认」，不会擅自判断为未接取。</p>
                <div class="sos-wish-summary"><span>${wishCounts.completed} 已完成</span><span>${wishCounts.active} 进行中</span><span>${wishCounts.incomplete} 未完成</span><span>${wishCounts.unknown} 待确认</span></div>
                <div class="sos-check-grid sos-wish-grid">${markRows(WISHES, "wishes", state.autoWishes)}</div>
            </section>

            <section class="sos-section">
                <div class="sos-section-head"><div><span class="sos-kicker">推进提示</span><h3>按需查看路线</h3></div></div>
                <p class="sos-help">简要提示不透露具体首领和隐藏内容；展开下方路线会显示任务、地点与剧情线索。</p>
                <details class="sos-route-details">
                    <summary>展开详细路线提示</summary>
                    <ol class="sos-route">${ROUTE_STEPS.map((step, index) => `<li><b>${index + 1}</b><span><strong>${escapeHtml(step.title)}</strong><small>${escapeHtml(step.detail)}</small><em>${escapeHtml(step.spoiler)}</em></span></li>`).join("")}</ol>
                </details>
            </section>

            <section class="sos-section sos-fish-section">
                <div class="sos-section-head">
                    <div><span class="sos-kicker">${FISH.length} 种水生虫</span><h3>投线器图鉴</h3></div>
                    <div class="sos-fish-actions"><span class="sos-section-count" id="sosFishCaught">已记录 ${fishCount} / ${FISH.length}</span><span class="sos-visible-count" id="sosFishVisible">当前显示 ${FISH.length} 种</span><button type="button" class="sos-quiet-button" data-action="copy-missing">复制未获得</button><button type="button" class="sos-quiet-button" data-action="reset-filters">重置筛选</button><button type="button" class="sos-quiet-button" data-action="reset-fish">清除手动记录</button></div>
                </div>
                <div class="sos-fish-progress-title"><strong>收集进度</strong><span>按已记录的不同种类统计</span></div>
                <div class="sos-milestones" aria-label="水生虫收集进度">
                    ${[
                        [12, "首个里程碑", "达到 12 种"],
                        [22, "鱼饵解锁", "达到 22 种"],
                        [36, "后续内容", "达到 36 种"],
                        [60, "图鉴完成", `收齐 ${FISH.length} 种`]
                    ].map(([count, title, detail]) => `<div class="sos-milestone ${fishCount >= count ? "reached" : ""}"><b>${count}</b><span><strong>${title}</strong><small>${detail}</small></span><em>${fishCount >= count ? "达成" : `还差 ${count - fishCount}`}</em></div>`).join("")}
                </div>
                <div class="sos-lure-order"><b>鱼饵</b><span>普通饵</span><i>→</i><span>熔岩饵</span><i>→</i><span>生命血饵</span><small>按鱼饵或区域筛选；点开钓点地图时才会加载地图图片。</small></div>
                <div class="sos-filters">
                    <label class="sos-search"><span>搜索</span><input id="sosSearch" type="search" placeholder="名称、区域、钓点或英文名" value="${escapeHtml(state.filters.query)}"></label>
                    <label><span>鱼饵</span><select id="sosLure"><option value="">全部鱼饵</option>${LURES.map(lure => `<option value="${lure}" ${state.filters.lure === lure ? "selected" : ""}>${LURE_LABELS[lure]}</option>`).join("")}</select></label>
                    <label><span>难度</span><select id="sosDifficulty"><option value="">全部难度</option>${["简单", "普通", "困难"].map(value => `<option ${state.filters.difficulty === value ? "selected" : ""}>${value}</option>`).join("")}</select></label>
                    <label><span>区域</span><select id="sosArea"><option value="">全部区域</option>${getAreas().map(area => `<option ${state.filters.area === area ? "selected" : ""}>${escapeHtml(area)}</option>`).join("")}</select></label>
                    <label><span>获得状态</span><select id="sosCatchState"><option value="" ${state.filters.catchState === "" ? "selected" : ""}>全部</option><option value="missing" ${state.filters.catchState === "missing" ? "selected" : ""}>未获得</option><option value="caught" ${state.filters.catchState === "caught" ? "selected" : ""}>已获得</option></select></label>
                    <label><span>排序</span><select id="sosSort"><option value="bait" ${state.filters.sort === "bait" ? "selected" : ""}>按鱼饵顺序</option><option value="id" ${state.filters.sort === "id" ? "selected" : ""}>按图鉴编号</option><option value="difficulty" ${state.filters.sort === "difficulty" ? "selected" : ""}>按难度</option></select></label>
                </div>
                <div class="sos-filter-status" id="sosFilterStatus"></div>
                <div class="sos-fish-grid" id="sosFishGrid"></div>
            </section>

            <details class="sos-sources">
                <summary>存档识别与手动记录说明</summary>
                <p>完成度依据工具、纹章和场景记录；祈愿读取 QuestCompletionData 中的 IsCompleted / IsActive；水生虫读取 ReelbugsDeposited 与 Collectables。没有对应任务记录时会显示「待确认」，避免把未匹配误报为未接取。</p>
                <small>手动勾选保存在当前浏览器并按存档文件名区分，不会改写存档。鱼种位置图在点开后加载。</small>
            </details>
        `;

        bindEvents(host);
        drawFish();
        if (focusedControl) {
            const selector = focusedControl.kind
                ? `[data-kind="${focusedControl.kind}"][data-id="${focusedControl.id}"]`
                : `button[data-action="${focusedControl.action}"]`;
            host.querySelector(selector)?.focus({ preventScroll: true });
        }
        window.scrollTo(window.scrollX, previousScrollY);
    }

    function getAreas() {
        return [...new Set(FISH.flatMap((fish) => fish.spots.map((spot) => spot.area)))].sort((a, b) => a.localeCompare(b, "zh-CN"));
    }

    function applyMapViewerTransform() {
        const stage = document.getElementById("sosMapStage");
        const link = document.getElementById("sosMapOriginalLink");
        const image = document.getElementById("sosMapViewerImage");
        if (!stage || !link || !image) return;

        const maxX = Math.max(0, (link.clientWidth * mapViewerState.scale - stage.clientWidth) / 2);
        const maxY = Math.max(0, (link.clientHeight * mapViewerState.scale - stage.clientHeight) / 2);
        mapViewerState.x = Math.max(-maxX, Math.min(maxX, mapViewerState.x));
        mapViewerState.y = Math.max(-maxY, Math.min(maxY, mapViewerState.y));
        link.style.transform = `translate(${mapViewerState.x}px, ${mapViewerState.y}px)`;
        image.style.transform = `scale(${mapViewerState.scale})`;
        stage.classList.toggle("is-dragging", mapViewerState.dragging);
    }

    function fitMapViewerImage() {
        const viewer = document.getElementById("sosMapViewer");
        const stage = document.getElementById("sosMapStage");
        const image = document.getElementById("sosMapViewerImage");
        if (!viewer?.classList.contains("is-open") || !stage || !image?.naturalWidth || !image.naturalHeight) return;

        const maxWidth = Math.max(1, stage.clientWidth - 24);
        const maxHeight = Math.max(1, stage.clientHeight - 24);
        const fitScale = Math.min(maxWidth / image.naturalWidth, maxHeight / image.naturalHeight, 1);
        image.style.width = `${Math.round(image.naturalWidth * fitScale)}px`;
        image.style.height = `${Math.round(image.naturalHeight * fitScale)}px`;
        applyMapViewerTransform();
    }

    function zoomMapViewer(nextScale, clientX, clientY) {
        const stage = document.getElementById("sosMapStage");
        if (!stage) return;
        const oldScale = mapViewerState.scale;
        const scale = Math.max(1, Math.min(5, nextScale));
        if (scale === 1) {
            mapViewerState.x = 0;
            mapViewerState.y = 0;
        } else if (clientX !== undefined && clientY !== undefined) {
            const rect = stage.getBoundingClientRect();
            const pointX = clientX - rect.left - rect.width / 2;
            const pointY = clientY - rect.top - rect.height / 2;
            const ratio = scale / oldScale;
            mapViewerState.x = pointX - (pointX - mapViewerState.x) * ratio;
            mapViewerState.y = pointY - (pointY - mapViewerState.y) * ratio;
        }
        mapViewerState.scale = scale;
        applyMapViewerTransform();
    }

    function resetMapViewer() {
        mapViewerState.scale = 1;
        mapViewerState.x = 0;
        mapViewerState.y = 0;
        applyMapViewerTransform();
    }

    function openMapViewer(url, title, trigger) {
        const viewer = document.getElementById("sosMapViewer");
        const image = document.getElementById("sosMapViewerImage");
        const originalLink = document.getElementById("sosMapOriginalLink");
        const titleNode = document.getElementById("sosMapViewerTitle");
        if (!viewer || !image || !originalLink) return;

        mapViewerLastFocus = trigger || document.activeElement;
        mapViewerPreviousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        originalLink.href = url;
        image.src = url;
        image.alt = `${title}钓点地图`;
        if (titleNode) titleNode.textContent = `${title} · 钓点地图`;
        viewer.classList.add("is-open");
        viewer.setAttribute("aria-hidden", "false");
        resetMapViewer();
        fitMapViewerImage();
        viewer.querySelector('[data-map-action="close"]')?.focus({ preventScroll: true });
    }

    function closeMapViewer() {
        const viewer = document.getElementById("sosMapViewer");
        if (!viewer?.classList.contains("is-open")) return;
        viewer.classList.remove("is-open");
        viewer.setAttribute("aria-hidden", "true");
        document.body.style.overflow = mapViewerPreviousOverflow;
        mapViewerState.dragging = false;
        mapViewerState.pointerId = null;
        mapViewerLastFocus?.focus?.({ preventScroll: true });
        mapViewerLastFocus = null;
    }

    function bindMapViewer() {
        const viewer = document.getElementById("sosMapViewer");
        const stage = document.getElementById("sosMapStage");
        const originalLink = document.getElementById("sosMapOriginalLink");
        const image = document.getElementById("sosMapViewerImage");
        if (!viewer || !stage || !originalLink || !image) return;

        viewer.addEventListener("click", (event) => {
            if (event.target === viewer) {
                closeMapViewer();
                return;
            }
            const button = event.target.closest("button[data-map-action]");
            if (!button) return;
            if (button.dataset.mapAction === "close") closeMapViewer();
            else if (button.dataset.mapAction === "reset") resetMapViewer();
            else if (button.dataset.mapAction === "zoom-in") zoomMapViewer(mapViewerState.scale * 1.25);
            else if (button.dataset.mapAction === "zoom-out") zoomMapViewer(mapViewerState.scale / 1.25);
        });

        originalLink.addEventListener("click", (event) => {
            if (event.button === 0 && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) event.preventDefault();
        });

        stage.addEventListener("pointerdown", (event) => {
            if (event.button !== 0 || mapViewerState.scale <= 1) return;
            event.preventDefault();
            mapViewerState.dragging = true;
            mapViewerState.pointerId = event.pointerId;
            mapViewerState.startX = event.clientX;
            mapViewerState.startY = event.clientY;
            mapViewerState.originX = mapViewerState.x;
            mapViewerState.originY = mapViewerState.y;
            stage.setPointerCapture(event.pointerId);
            applyMapViewerTransform();
        });

        stage.addEventListener("pointermove", (event) => {
            if (!mapViewerState.dragging || event.pointerId !== mapViewerState.pointerId) return;
            mapViewerState.x = mapViewerState.originX + event.clientX - mapViewerState.startX;
            mapViewerState.y = mapViewerState.originY + event.clientY - mapViewerState.startY;
            applyMapViewerTransform();
        });

        const stopDragging = (event) => {
            if (event.pointerId !== mapViewerState.pointerId) return;
            mapViewerState.dragging = false;
            mapViewerState.pointerId = null;
            applyMapViewerTransform();
        };
        stage.addEventListener("pointerup", stopDragging);
        stage.addEventListener("pointercancel", stopDragging);
        stage.addEventListener("lostpointercapture", stopDragging);

        stage.addEventListener("wheel", (event) => {
            event.preventDefault();
            zoomMapViewer(mapViewerState.scale * Math.exp(-event.deltaY * 0.002), event.clientX, event.clientY);
        }, { passive: false });

        image.addEventListener("load", fitMapViewerImage);
        window.addEventListener("resize", fitMapViewerImage);
        document.addEventListener("keydown", (event) => {
            if (!viewer.classList.contains("is-open")) return;
            if (event.key === "Escape") {
                closeMapViewer();
                return;
            }
            if (event.key === "+" || event.key === "=") zoomMapViewer(mapViewerState.scale * 1.25);
            else if (event.key === "-") zoomMapViewer(mapViewerState.scale / 1.25);
            else if (event.key === "0") resetMapViewer();
            else if (event.key === "Tab") {
                const focusables = [...viewer.querySelectorAll('button:not(:disabled), a[href]')];
                const first = focusables[0];
                const last = focusables[focusables.length - 1];
                if (event.shiftKey && document.activeElement === first) {
                    event.preventDefault();
                    last?.focus();
                } else if (!event.shiftKey && document.activeElement === last) {
                    event.preventDefault();
                    first?.focus();
                }
            }
        });
    }

    function fishMatches(fish) {
        const query = normalize(state.filters.query);
        if (query && !normalize([fish.name, fish.englishName, fish.saveName, ...fish.spots.flatMap((spot) => [spot.name, spot.area, spot.bait])].join(" ")).includes(query)) return false;
        if (state.filters.difficulty && fish.difficulty !== state.filters.difficulty) return false;
        if (state.filters.area && !fish.spots.some((spot) => spot.area === state.filters.area)) return false;
        if (state.filters.lure && !fish.spots.some((spot) => spot.bait === state.filters.lure)) return false;
        const caught = isChecked("fish", fish.id, state.autoFish);
        if (state.filters.catchState === "missing" && caught) return false;
        if (state.filters.catchState === "caught" && !caught) return false;
        return true;
    }

    function drawFish() {
        const grid = document.getElementById("sosFishGrid");
        if (!grid) return;
        const visible = FISH.filter(fishMatches).sort((a, b) => {
            if (state.filters.sort === "id") return a.id - b.id;
            if (state.filters.sort === "difficulty") return DIFFICULTY_ORDER[a.difficulty] - DIFFICULTY_ORDER[b.difficulty] || a.lureOrder - b.lureOrder || a.id - b.id;
            return a.lureOrder - b.lureOrder || a.id - b.id;
        });

        const countNode = document.getElementById("sosFishVisible");
        const caughtNode = document.getElementById("sosFishCaught");
        const status = document.getElementById("sosFilterStatus");
        const visibleMissing = visible.filter((fish) => !isChecked("fish", fish.id, state.autoFish)).length;
        if (countNode) countNode.textContent = `显示 ${visible.length} 种 · 未获得 ${visibleMissing} 种`;
        if (caughtNode) caughtNode.textContent = `已记录 ${totalCaught()} / ${FISH.length}`;
        if (status) {
            const groupCounts = LURES.map((lure) => `${LURE_LABELS[lure]} ${visible.filter((fish) => fish.primaryBait === lure).length}`).join("　·　");
            status.textContent = state.filters.lure
                ? `${LURE_LABELS[state.filters.lure]} 匹配 ${visible.length} 种　·　其中未获得 ${visibleMissing} 种　·　已记录 ${totalCaught()} / ${FISH.length}`
                : `主要鱼饵归类：${groupCounts}　·　当前未获得 ${visibleMissing} 种　·　已记录 ${totalCaught()} / ${FISH.length}`;
        }

        if (!visible.length) {
            grid.innerHTML = `<div class="sos-empty">没有匹配的鱼种或钓点，请调整筛选条件</div>`;
            return;
        }

        let lastBait = null;
        const cards = [];
        visible.forEach((fish) => {
            if (state.filters.sort === "bait" && fish.primaryBait !== lastBait) {
                lastBait = fish.primaryBait;
                const group = visible.filter((item) => item.primaryBait === lastBait).length;
                cards.push(`<div class="sos-bait-heading"><span>${LURE_LABELS[lastBait]}</span><small>${group} 种主要鱼获</small></div>`);
            }
            cards.push(fishCard(fish));
        });
        grid.innerHTML = cards.join("");
    }

    function fishCard(fish) {
        const automatic = state.autoFish.has(fish.id);
        const checked = automatic || hasManual("fish", fish.id);
        const matchingSpots = fish.spots.filter((spot) => !state.filters.lure || spot.bait === state.filters.lure);
        const orderedSpots = [...matchingSpots].sort((a, b) => Number(b.recommended) - Number(a.recommended) || b.chanceValue - a.chanceValue);
        const shownSpots = orderedSpots.slice(0, 2);
        const otherSpots = orderedSpots.slice(2);
        const spotMarkup = (spot) => `<li><span>${escapeHtml(spot.name)}</span><b>${escapeHtml(spot.chance)}</b><em>${escapeHtml(LURE_LABELS[spot.bait] || spot.bait)}${spot.recommended ? " · 推荐" : ""}</em>${spot.condition ? `<small>${escapeHtml(spot.condition)}</small>` : ""}</li>`;

        return `<article class="sos-fish-card ${checked ? "is-caught" : ""}">
            <div class="sos-fish-top">
                <label class="sos-fish-check" title="${automatic ? "已从存档捕获记录中识别" : "手动记录捕获情况"}">
                    <input type="checkbox" data-kind="fish" data-id="${fish.id}" aria-label="${escapeHtml(fish.name)}获得情况" ${checked ? "checked" : ""} ${automatic ? "disabled" : ""}>
                    <span>${automatic ? "存档已识别" : checked ? "手动记录" : "标记已获得"}</span>
                </label>
                <span class="sos-fish-id">#${String(fish.id).padStart(2, "0")}</span>
            </div>
            <div class="sos-fish-title"><div><h4>${escapeHtml(fish.name)}</h4></div><span class="sos-difficulty d-${escapeHtml(fish.difficulty)}">${escapeHtml(fish.difficulty)}</span></div>
            <div class="sos-fish-tags"><span class="sos-lure-tag lure-${fish.lureOrder}">${LURE_LABELS[fish.primaryBait]}</span>${[...new Set(fish.spots.map(spot => spot.bait))].length > 1 ? `<span class="sos-alt-tag">多种鱼饵可钓</span>` : ""}</div>
            <ul class="sos-spot-list">${shownSpots.map(spotMarkup).join("")}</ul>
            ${otherSpots.length ? `<details class="sos-more-spots"><summary>更多钓点（${otherSpots.length}）</summary><ul class="sos-spot-list">${otherSpots.map(spotMarkup).join("")}</ul></details>` : ""}
            ${fish.map ? `<a class="sos-map-link sos-map-compact" href="${escapeHtml(fish.map)}" target="_blank" rel="noopener noreferrer" title="查看钓点地图" data-map-title="${escapeHtml(fish.name)}">查看钓点地图 ↗</a>` : ""}
        </article>`;
    }

    function bindEvents(host) {
        const updateFilter = (target) => {
            if (target.id === "sosSearch") state.filters.query = target.value;
            else if (target.id === "sosLure") state.filters.lure = target.value;
            else if (target.id === "sosDifficulty") state.filters.difficulty = target.value;
            else if (target.id === "sosArea") state.filters.area = target.value;
            else if (target.id === "sosCatchState") state.filters.catchState = target.value;
            else if (target.id === "sosSort") state.filters.sort = target.value;
            else return false;
            drawFish();
            return true;
        };

        host.oninput = (event) => { updateFilter(event.target); };

        host.onchange = (event) => {
            const target = event.target;
            if (updateFilter(target)) return;
            if (target.matches("input[type=checkbox][data-kind][data-id]")) {
                const kind = target.dataset.kind;
                if (kind === "fish" && state.autoFish.has(Number(target.dataset.id))) return;
                if (kind === "completion" && state.autoCompletion.has(target.dataset.id)) return;
                if (kind === "wishes" && state.autoWishes.get(target.dataset.id)?.status === "completed") return;
                setManual(kind, kind === "fish" ? Number(target.dataset.id) : target.dataset.id, target.checked);
                render();
            }
        };

        host.onclick = (event) => {
            const mapLink = event.target.closest("a.sos-map-link");
            if (mapLink && event.button === 0 && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
                event.preventDefault();
                openMapViewer(mapLink.href, mapLink.dataset.mapTitle || "水生虫", mapLink);
                return;
            }
            const button = event.target.closest("button[data-action]");
            if (!button) return;
            if (button.dataset.action === "reset-fish") {
                state.manual.fish = [];
                writeManual();
                render();
            } else if (button.dataset.action === "copy-missing") {
                copyMissingFish();
            } else if (button.dataset.action === "reset-filters") {
                state.filters = { query: "", lure: "", difficulty: "", area: "", sort: "bait", catchState: "" };
                render();
            }
        };
    }

    function copyMissingFish() {
        const missing = FISH.filter((fish) => !isChecked("fish", fish.id, state.autoFish));
        const text = LURES.map((lure) => {
            const group = missing.filter((fish) => fish.primaryBait === lure);
            return group.length ? `${LURE_LABELS[lure]}\n${group.map((fish) => `- ${fish.name}（${fish.spots.find(spot => spot.recommended)?.name || fish.spots[0]?.name || ""}）`).join("\n")}` : "";
        }).filter(Boolean).join("\n\n");
        if (!text) {
            alert("图鉴已全部标记完成。");
            return;
        }
        if (navigator.clipboard?.writeText) {
            navigator.clipboard.writeText(text).then(() => alert("已复制缺漏鱼种，并按鱼饵顺序分组"), () => window.prompt("复制缺漏鱼种：", text));
        } else {
            window.prompt("复制缺漏鱼种：", text);
        }
    }

    bindMapViewer();

    window.SeaOfSorrow = {
        render(save, fullJson, fileName) {
            state.save = save || null;
            state.fullJson = fullJson || null;
            state.fileName = fileName || "";
            render();
        }
    };
})(window);
