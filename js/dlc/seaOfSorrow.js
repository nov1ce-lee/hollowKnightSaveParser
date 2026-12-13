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
        { id: "saltpillo", name: "盐囊", toolNames: ["Saltpillo"], route: "前往纺络湾的劫掠者堡垒，击败寝室内的敌人后，从右侧潜艇处取得" },
        { id: "linecaster", name: "投线器", toolNames: ["Linecaster", "Linecaster Lure & Net", "Linecaster Lures & Net"], route: "在盐沫庄园下方找到盐侍仆斯克拉奇，接取「垂钓者之礼」时获得" },
        { id: "saltSatchel", name: "盐囊袋", toolNames: ["Salt Satchel"], route: "完成纺络湾愿望墙的「寻回鱿鳍拟饵」，交回 4 个鱿鳍拟饵" },
        { id: "deepPearl", name: "深海珍珠", toolNames: ["Deep Pearl"], route: "取得生命血饵后，在溺亡海渊底部水池钓出并击败隐藏首领普拉斯米迪亚" },
        { id: "trextant", name: "测海仪", toolNames: ["Trextant"], route: "在纺络湾向斯奎尔购买，价格为 350 念珠" },
        { id: "seafarerCrest", name: "航海者纹章", crestNames: ["Seafarer", "Seafarer Crest"], saveFlags: ["GotSeafarerCrest"], route: "解开尖滩礁的 2-3-1-1 钟谜题后，进入劫掠者堡垒取得" },
        { id: "evolvedSeafarerCrest", name: "进化的航海者纹章", saveFlags: ["EvolvedSeafarerCrest"], route: "推进悲恸之海主线，在孵育崖击败蓝血船长后进化" }
    ];

    const WISHES = [
        { id: "mercy", name: "怜悯受掠者", saveNames: ["Mercy for the Scoured", "Rebuilding the Bay"], route: "向纺络湾愿望墙捐赠 360 念珠，帮助重建海湾" },
        { id: "eggs", name: "收集格罗尔蛋", saveNames: ["Egg Gathering"], route: "收集悬崖上的 6 枚格罗尔蛋，交回愿望墙" },
        { id: "jigs", name: "寻回鱿鳍拟饵", saveNames: ["Retrieve Squib Jigs"], route: "在纺络湾与外岛找齐 4 个鱿鳍拟饵，并交回愿望墙" },
        { id: "bugs", name: "漂流虫", saveNames: ["Bugs Adrift"], route: "在蛤咬湾通过望远镜发现加莫加，再找咸壳酒馆顶层的皮普推进救援" },
        { id: "abersham", name: "贪得无厌的阿伯沙姆", saveNames: ["Abersham the Insatiable"], route: "击退海湾突袭后接取狩猎，击败阿伯沙姆并把格罗尔羽毛交给咸壳酒馆的格莉" },
        { id: "story", name: "悲恸之海主线", saveNames: ["Sea of Sorrow"], route: "击败恐惧之爪取回磁石，前往孵育崖完成主线" }
    ];

    const ROUTE_STEPS = [
        { title: "纺络湾起步", detail: "先接「收集格罗尔蛋」「寻回鱿鳍拟饵」和「怜悯受掠者」；探索海湾上方时顺手收集 6 枚蛋，360 念珠可以等主要船费和地图开销稳定后再捐" },
        { title: "开通外岛与要塞", detail: "沿纺络湾、双子岛、蛤咬湾和尖滩礁找齐 4 个拟饵；在尖滩礁按 2-3-1-1 敲钟，开启劫掠者堡垒并取得航海者纹章" },
        { title: "拿鱼竿并推进鱼获", detail: "备好简易钥匙，在劫掠者堡垒打开瞭望室并标出盐沫庄园；找到斯克拉奇领取投线器和「垂钓者之礼」；向斯克拉奇上交不同鱼种，12 种完成愿望并获得忆境纪念盒与缺漏提示，22 种取得熔岩饵，36 种取得卧室钥匙，再进卧室拿生命血饵" },
        { title: "救援漂流虫，开通潜海艇", detail: "在蛤咬湾望远镜发现加莫加，找咸壳酒馆顶层的皮普接「漂流虫」，再到漂流虫筏完成救援并取得闪电灯泡；进入加莫加击败普拉斯马拉克斯后获得潜海艇，开通溺亡海渊等远海区域" },
        { title: "推进主线并处理新愿望", detail: "推进劫掠者堡垒剧情并击退蓝血船长的突袭；回纺络湾刷新愿望墙，接取新开放的「贪得无厌的阿伯沙姆」，再与要塞高处的米戈接取「悲恸之海」主线" },
        { title: "完成主线与收集", detail: "乘潜海艇前往溺亡海渊击败恐惧之爪取回磁石，交给米戈后穿过达因提卢斯号，在孵育崖再战蓝血船长；最后核对 6 项核心愿望和 7 项完成度，收集 60 种水生虫；普拉斯米迪亚是隐藏首领，需先取得生命血饵并前往溺亡海渊底部" }
    ];

    const state = {
        save: null,
        fullJson: null,
        fileName: "",
        manual: { fish: [], completion: [], wishes: [] },
        autoFish: new Set(),
        fishReadCounts: { deposited: 0, collectables: 0 },
        autoCompletion: new Set(),
        autoWishes: new Set(),
        filters: { query: "", lure: "", difficulty: "", area: "", sort: "bait" }
    };
    const mapViewerState = { scale: 1, x: 0, y: 0, dragging: false, pointerId: null, startX: 0, startY: 0, originX: 0, originY: 0 };
    let mapViewerLastFocus = null;
    let mapViewerPreviousOverflow = "";

    const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[char]));

    const normalize = (value) => String(value ?? "").trim().toLowerCase();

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
                wishes: Array.isArray(saved.wishes) ? saved.wishes : []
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
        const list = container.savedData ?? container.SavedData ?? container.list ?? container.List;
        return Array.isArray(list) ? list : [];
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
        const data = item?.Data || item?.data || {};
        return item?.Name || item?.name || item?.FishName || item?.fishName || item?.ReelbugName || item?.reelbugName || item?.Value || item?.value || data.Name || data.name || "";
    }

    function fishEntryHasAmount(item) {
        if (!item || typeof item !== "object") return true;
        const data = item.Data || item.data || {};
        const amounts = [data.Amount, data.amount, item.Amount, item.amount]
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
        return value === true || value === 1 || value === "true" || value === "1";
    }

    function persistentBoolSet(fullJson) {
        const root = fullJson?.sceneData || {};
        const source = root.persistentBools || root.persistentBoolItems;
        const list = source?.serializedList || source;
        const found = new Set();
        if (!Array.isArray(list)) return found;
        list.forEach((entry) => {
            const id = entry?.id || entry?.ID || entry?.name || entry?.Name;
            const value = entry?.value ?? entry?.Value ?? entry?.activated;
            if (id && boolValue(value)) found.add(normalize(id));
        });
        return found;
    }

    function getAutoCompletion(save, fullJson) {
        const found = new Set();
        if (!save) return found;

        const tools = new Map(saveEntries(save.Tools).map((item) => [normalize(item?.Name), item?.Data || {}]));
        const crests = new Map(saveEntries(save.ToolEquips).map((item) => [normalize(item?.Name), item?.Data || {}]));
        const sceneBools = persistentBoolSet(fullJson);

        COMPLETION_ITEMS.forEach((item) => {
            let done = false;
            if (item.toolNames) {
                done = item.toolNames.some((name) => boolValue(tools.get(normalize(name))?.IsUnlocked));
            }
            if (item.crestNames) {
                done = item.crestNames.some((name) => boolValue(crests.get(normalize(name))?.IsUnlocked));
            }
            if (item.saveFlags) {
                done = item.saveFlags.some((flag) =>
                    boolValue(save[flag]) || boolValue(save[flag.charAt(0).toLowerCase() + flag.slice(1)]) || sceneBools.has(normalize(flag))
                );
            }
            if (done) found.add(item.id);
        });
        return found;
    }

    function getAutoWishes(save) {
        const found = new Set();
        const quests = new Map(saveEntries(save?.QuestCompletionData).map((item) => [normalize(item?.Name), item?.Data || {}]));
        WISHES.forEach((wish) => {
            const done = wish.saveNames.some((name) => boolValue(quests.get(normalize(name))?.IsCompleted));
            if (done) found.add(wish.id);
        });
        return found;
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
        return WISHES.reduce((count, wish) => count + (isChecked("wishes", wish.id, state.autoWishes) ? 1 : 0), 0);
    }

    function setManual(kind, id, value) {
        const values = new Set(state.manual[kind]);
        if (value) values.add(id);
        else values.delete(id);
        state.manual[kind] = [...values];
        writeManual();
    }

    function markRows(rows, kind, autoSet, description) {
        return rows.map((item) => {
            const automatic = autoSet.has(item.id);
            const checked = automatic || hasManual(kind, item.id);
            return `<label class="sos-check-row ${checked ? "is-done" : ""}">
                <input type="checkbox" data-kind="${kind}" data-id="${escapeHtml(item.id)}" ${checked ? "checked" : ""} ${automatic ? "disabled" : ""}>
                <span class="sos-check-copy"><strong>${escapeHtml(item.name)}</strong>${description ? `<small>${escapeHtml(description(item))}</small>` : ""}</span>
                <span class="sos-source-tag ${automatic ? "auto" : "manual"}">${automatic ? "存档" : checked ? "手动" : "待确认"}</span>
            </label>`;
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
        const baseResult = state.save && window.SaveCalculator && window.GAMES?.silksong
            ? window.SaveCalculator.calculateCompletion(state.save, window.GAMES.silksong, state.fullJson).total
            : null;
        const overall = baseResult === null ? null : baseResult + percentCount;
        const progressNote = state.save
            ? `当前存档：${escapeHtml(state.fileName || "丝之歌存档")} · 自动识别 ${state.autoFish.size} 种水生虫 · 捕获列表 ${state.fishReadCounts.deposited} 项 · 收集物 ${state.fishReadCounts.collectables} 项 · 其余可手动勾选`
            : "可直接使用手动图鉴；解析丝之歌存档后会尝试同步已捕获水生虫与已完成愿望";

        host.innerHTML = `
            <div class="sos-hero">
                <div class="sos-kicker">空洞骑士：丝之歌 · 悲恸之海</div>
                <h2>悲恸之海扩展 · 完成度分析</h2>
                <p>先查看扩展完成度项目与纺络湾愿望，再按建议路线推进；钓鱼部分集中列出鱼饵顺序、解锁节点和 60 种水生虫</p>
                <div class="sos-hero-note">${progressNote}</div>
            </div>

            <div class="sos-overview">
                <article class="sos-stat-card accent">
                    <span>扩展完成度</span><strong>${percentCount}<small> / 7%</small></strong>
                    <div class="sos-progress"><i style="width:${percentCount / 7 * 100}%"></i></div>
                    <small>7 个游戏计入的完成度项目，每项 1%</small>
                </article>
                <article class="sos-stat-card">
                    <span>水生虫进度</span><strong>${fishCount}<small> / 60 种</small></strong>
                    <div class="sos-progress"><i style="width:${fishCount / 60 * 100}%"></i></div>
                    <small>${state.autoFish.size} 种存档识别 · ${FISH.filter(fish => hasManual("fish", fish.id) && !state.autoFish.has(fish.id)).length} 种手动勾选</small>
                </article>
                <article class="sos-stat-card">
                    <span>丝之歌总完成度</span><strong>${overall === null ? "—" : `${overall}`}<small> / 107%</small></strong>
                    <div class="sos-progress"><i style="width:${overall === null ? 0 : Math.min(100, overall / 107 * 100)}%"></i></div>
                    <small>${baseResult === null ? "解析存档后显示本体完成度与扩展完成度" : `本体 ${baseResult}/100% + 扩展 ${percentCount}/7%`}</small>
                </article>
            </div>

            <section class="sos-section">
                <div class="sos-section-head"><div><span class="sos-kicker">7 项完成度</span><h3>悲恸之海完成度项目</h3></div><span class="sos-section-count">${percentCount} / 7</span></div>
                <p class="sos-help">完成度按游戏计入总百分比；手动勾选只保存在当前浏览器，不会改写存档</p>
                <div class="sos-check-grid">${markRows(COMPLETION_ITEMS, "completion", state.autoCompletion, item => item.route)}</div>
            </section>

            <section class="sos-section">
                <div class="sos-section-head"><div><span class="sos-kicker">愿望墙</span><h3>纺络湾六项核心愿望</h3></div><span class="sos-section-count">${wishesCount()} / 6</span></div>
                <p class="sos-help">会尝试从存档读取愿望完成状态；没有匹配字段时可手动记录</p>
                <div class="sos-check-grid sos-wish-grid">${markRows(WISHES, "wishes", state.autoWishes, wish => wish.route)}</div>
            </section>

            <section class="sos-section">
                <div class="sos-section-head"><div><span class="sos-kicker">扩展推进</span><h3>主线与收集路线</h3></div></div>
                <ol class="sos-route">${ROUTE_STEPS.map((step, index) => `<li><b>${index + 1}</b><span><strong>${escapeHtml(step.title)}</strong><small>${escapeHtml(step.detail)}</small></span></li>`).join("")}</ol>
            </section>

            <section class="sos-section sos-fish-section">
                <div class="sos-section-head">
                    <div><span class="sos-kicker">60 种水生虫</span><h3>水生虫钓鱼图鉴</h3></div>
                    <div class="sos-fish-actions"><span class="sos-section-count" id="sosFishCaught">已勾选 ${fishCount} / 60</span><span class="sos-visible-count" id="sosFishVisible">当前显示 ${FISH.length} 种</span><button type="button" class="sos-quiet-button" data-action="copy-missing">复制缺漏鱼种</button><button type="button" class="sos-quiet-button" data-action="reset-fish">清除手动记录</button></div>
                </div>
                <div class="sos-fish-progress-title"><strong>钓鱼里程碑</strong><span>按已捕获鱼种数解锁</span></div>
                <div class="sos-milestones" aria-label="钓鱼里程碑">
                    ${[
                        [12, "垂钓者之礼", "完成愿望并获得忆境纪念盒与缺漏提示"],
                        [22, "熔岩饵", "解锁熔岩水域"],
                        [36, "卧室钥匙", "打开楼上卧室取得生命血饵"],
                        [60, "完整图鉴", "收齐全部 60 种水生虫"]
                    ].map(([count, title, detail]) => `<div class="sos-milestone ${fishCount >= count ? "reached" : ""}"><b>${count}</b><span><strong>${title}</strong><small>${detail}</small></span><em>${fishCount >= count ? "达成" : `还差 ${count - fishCount}`}</em></div>`).join("")}
                </div>
                <div class="sos-lure-order"><b>推荐查看顺序</b><span>普通饵</span><i>→</i><span>熔岩饵</span><i>→</i><span>生命血饵</span><small>同一种鱼可在多个水点出现；卡片会展示图鉴钓点实际标注的鱼饵</small></div>
                <div class="sos-filters">
                    <label class="sos-search"><span>搜索</span><input id="sosSearch" type="search" placeholder="鱼名、区域或具体水点" value="${escapeHtml(state.filters.query)}"></label>
                    <label><span>鱼饵</span><select id="sosLure"><option value="">全部鱼饵</option>${LURES.map(lure => `<option value="${lure}" ${state.filters.lure === lure ? "selected" : ""}>${LURE_LABELS[lure]}</option>`).join("")}</select></label>
                    <label><span>难度</span><select id="sosDifficulty"><option value="">全部难度</option>${["简单", "普通", "困难"].map(value => `<option ${state.filters.difficulty === value ? "selected" : ""}>${value}</option>`).join("")}</select></label>
                    <label><span>区域</span><select id="sosArea"><option value="">全部区域</option>${getAreas().map(area => `<option ${state.filters.area === area ? "selected" : ""}>${escapeHtml(area)}</option>`).join("")}</select></label>
                    <label><span>排序</span><select id="sosSort"><option value="bait" ${state.filters.sort === "bait" ? "selected" : ""}>按鱼饵顺序</option><option value="id" ${state.filters.sort === "id" ? "selected" : ""}>按图鉴编号</option><option value="difficulty" ${state.filters.sort === "difficulty" ? "selected" : ""}>按难度</option></select></label>
                </div>
                <div class="sos-filter-status" id="sosFilterStatus"></div>
                <div class="sos-fish-grid" id="sosFishGrid"></div>
            </section>

            <div class="sos-sources">
                <strong>资料与字段参考</strong>
                <span>扩展信息参见 <a href="https://x.com/TeamCherryGames/status/2131404145978659163" target="_blank" rel="noopener noreferrer">Team Cherry 更新公告</a>；推进路线参考 <a href="https://www.gamersky.com/handbook/202612/2266208.shtml" target="_blank" rel="noopener noreferrer">纺络湾流程攻略</a>、<a href="https://seaofsorrow.com/wishes" target="_blank" rel="noopener noreferrer">六项愿望与推荐顺序</a> 和 <a href="https://hollowknight.wiki/w/Sea_of_Sorrow_(Wish)" target="_blank" rel="noopener noreferrer">悲恸之海主线愿望条目</a>；鱼饵里程碑参考 <a href="https://seaofsorrow.com/zh/fishing" target="_blank" rel="noopener noreferrer">中文钓鱼攻略</a>；完成度项目依据 <a href="https://hollowknight.wiki/w/Completion_(Silksong)" target="_blank" rel="noopener noreferrer">丝之歌完成度条目</a>；鱼种名与存档字段对应参考 <a href="https://www.reddit.com/r/Silksong/comments/1yj6dji/sea_of_sorrow_all_fish_names_for_save_file_edit/" target="_blank" rel="noopener noreferrer">玩家存档字段记录</a></span>
                <small>悲恸之海是免费扩展；本模块是本地进度辅助页，不会上传或修改存档</small>
            </div>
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
        if (countNode) countNode.textContent = `当前显示 ${visible.length} 种`;
        if (caughtNode) caughtNode.textContent = `已勾选 ${totalCaught()} / 60`;
        if (status) {
            const groupCounts = LURES.map((lure) => `${LURE_LABELS[lure]} ${visible.filter((fish) => fish.primaryBait === lure).length}`).join("　·　");
            status.textContent = state.filters.lure
                ? `${LURE_LABELS[state.filters.lure]} 可用钓点匹配 ${visible.length} 种　｜　已勾选 ${totalCaught()} / 60 种`
                : `主要鱼饵归类：${groupCounts}　｜　已勾选 ${totalCaught()} / 60 种`;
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
                    <input type="checkbox" data-kind="fish" data-id="${fish.id}" ${checked ? "checked" : ""} ${automatic ? "disabled" : ""}>
                    <span>${automatic ? "存档" : checked ? "已捕获" : "手动勾选"}</span>
                </label>
                <span class="sos-fish-id">#${String(fish.id).padStart(2, "0")}</span>
            </div>
            <div class="sos-fish-title"><div><h4>${escapeHtml(fish.name)}</h4></div><span class="sos-difficulty d-${escapeHtml(fish.difficulty)}">${escapeHtml(fish.difficulty)}</span></div>
            <div class="sos-fish-tags"><span class="sos-lure-tag lure-${fish.lureOrder}">${LURE_LABELS[fish.primaryBait]}</span>${[...new Set(fish.spots.map(spot => spot.bait))].length > 1 ? `<span class="sos-alt-tag">多种鱼饵可钓</span>` : ""}</div>
            <ul class="sos-spot-list">${shownSpots.map(spotMarkup).join("")}</ul>
            ${otherSpots.length ? `<details class="sos-more-spots"><summary>更多钓点（${otherSpots.length}）</summary><ul class="sos-spot-list">${otherSpots.map(spotMarkup).join("")}</ul></details>` : ""}
            ${fish.map ? `<a class="sos-map-link" href="${escapeHtml(fish.map)}" target="_blank" rel="noopener noreferrer" title="点击在站内放大查看；右键可在新标签页打开原图" data-map-title="${escapeHtml(fish.name)}"><img src="${escapeHtml(fish.map)}" loading="lazy" referrerpolicy="no-referrer" alt="${escapeHtml(fish.name)}钓点地图"><span>点击放大查看 ↗</span></a>` : ""}
        </article>`;
    }

    function bindEvents(host) {
        const updateFilter = (target) => {
            if (target.id === "sosSearch") state.filters.query = target.value;
            else if (target.id === "sosLure") state.filters.lure = target.value;
            else if (target.id === "sosDifficulty") state.filters.difficulty = target.value;
            else if (target.id === "sosArea") state.filters.area = target.value;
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
                if (kind === "wishes" && state.autoWishes.has(target.dataset.id)) return;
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
            }
        };
    }

    function copyMissingFish() {
        const missing = FISH.filter((fish) => !isChecked("fish", fish.id, state.autoFish));
        const text = LURES.map((lure) => {
            const group = missing.filter((fish) => fish.primaryBait === lure);
            return group.length ? `${LURE_LABELS[lure]}\n${group.map((fish) => `- ${fish.name}（${fish.spots.find(spot => spot.recommended)?.name || fish.spots[0]?.name || ""}）`).join("\n")}` : "";
        }).filter(Boolean).join("\n\n");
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
