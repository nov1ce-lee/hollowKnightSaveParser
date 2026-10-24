window.GAMES = window.GAMES || {};

window.GAMES.silksong = {
    id: 'silksong',
    title: 'Silksong 100% 分析器',
    maxPercent: 100,

    // Modifiable Items Configuration
    modifiableItems: [
        {
            name: "念珠",
            type: "number",
            getValue: (save) => save.geo || 0,
            setValue: (save, val) => save.geo = parseInt(val)
        },
        {
            name: "甲壳碎片",
            type: "number",
            getValue: (save) => save.ShellShards || 0,
            setValue: (save, val) => save.ShellShards = parseInt(val)
        },
        {
            name: "羽毛笔颜色",
            type: "select",
            desc: "修改地图&羽毛笔的外观。<b>白色</b>为沙克拉出售的普通羽毛笔；<b>红色</b>和<b>紫色</b>为特罗比奥相关的稀有外观。颜色仅影响外观，制图功能相同。",
            options: [
                { value: 0, label: "未获得" },
                { value: 1, label: "白色羽毛笔" },
                { value: 2, label: "红色羽毛笔" },
                { value: 3, label: "紫色羽毛笔" }
            ],
            getValue: (save) => Number.isInteger(save.QuillState) ? save.QuillState : 0,
            setValue: (save, val) => save.QuillState = parseInt(val, 10)
        },
        {
            name: "沙克拉",
            type: "boolean",
            trueText: "日志已记录",
            falseText: "日志未记录",
            desc: "在第三幕前未挑战沙克拉会无法解锁日志，可以手动添加",
            getValue: (save) => save.EnemyJournalKillData?.list?.find(t => t.Name === "Shakra")?.Record?.HasBeenSeen,
            setValue: (save, val) => {
                const name = "Shakra";
                if (!save.EnemyJournalKillData?.list) return;
                
                let item = save.EnemyJournalKillData.list.find(t => t.Name === name);
                if (val) {
                    if (!item) {
                        save.EnemyJournalKillData.list.push({
                            "Name": name,
                            "Record": {
                                "Kills": 1,
                                "HasBeenSeen": true
                            }
                        });
                    } else {
                        if (!item.Record) item.Record = {
                            "Kills": 1,
                            "HasBeenSeen": true
                        };
                    }
                } else {
                    if (item && item.Record) item.Record.HasBeenSeen = false;
                }
            }
        },
        {
            name: "加蒙德&扎扎",
            type: "boolean",
            trueText: "日志已记录",
            falseText: "日志未记录",
            desc: "在第三幕前未挑战加蒙德&扎扎会无法解锁日志，可以手动添加",
            getValue: (save) => save.EnemyJournalKillData?.list?.find(t => t.Name === "Garmond_Zaza")?.Record?.HasBeenSeen,
            setValue: (save, val) => {
                const name = "Garmond_Zaza";
                if (!save.EnemyJournalKillData?.list) return;
                
                let item = save.EnemyJournalKillData.list.find(t => t.Name === name);
                if (val) {
                    if (!item) {
                        save.EnemyJournalKillData.list.push({
                            "Name": name,
                            "Record": {
                                "Kills": 1,
                                "HasBeenSeen": true
                            }
                        });
                    } else {
                        if (!item.Record) item.Record = {
                            "Kills": 1,
                            "HasBeenSeen": true
                        };
                    }
                } else {
                    if (item && item.Record) item.Record.HasBeenSeen = false;
                }
            }
        },
        {
            name: "苍白苜鹿",
            type: "boolean",
            trueText: "日志已记录",
            falseText: "日志未记录",
            desc: "在翠庭未击败苍白苜鹿会无法解锁日志，可以手动添加",
            getValue: (save) => save.EnemyJournalKillData?.list?.find(t => t.Name === "Cloverstag White")?.Record?.HasBeenSeen,
            setValue: (save, val) => {
                const name = "Cloverstag White";
                if (!save.EnemyJournalKillData?.list) return;
                
                let item = save.EnemyJournalKillData.list.find(t => t.Name === name);
                if (val) {
                    if (!item) {
                        save.EnemyJournalKillData.list.push({
                            "Name": name,
                            "Record": {
                                "Kills": 1,
                                "HasBeenSeen": true
                            }
                        });
                    } else {
                        if (!item.Record) item.Record = {
                            "Kills": 1,
                            "HasBeenSeen": true
                        };
                    }
                } else {
                    if (item && item.Record) item.Record.HasBeenSeen = false;
                }
            }
        },
        {
            name: "壳囊",
            type: "boolean",
            trueText: "已获取",
            falseText: "未获取",
            desc: "在非钢魂模式下获取<b>钢魂模式下</b>特有的<b>壳囊</b><br>会在背包中额外多出壳囊",
            getValue: (save) => save.Tools?.savedData?.find(t => t.Name === "Shell Satchel")?.Data?.IsUnlocked,
            setValue: (save, val) => {
                const toolName = "Shell Satchel";
                if (!save.Tools?.savedData) return;
                
                let item = save.Tools.savedData.find(t => t.Name === toolName);
                if (val) {
                    if (!item) {
                        save.Tools.savedData.push({
                            "Name": toolName,
                            "Data": {
                                "IsUnlocked": true,
                                "IsHidden": false,
                                "HasBeenSeen": true,
                                "HasBeenSelected": false,
                                "AmountLeft": 0
                            }
                        });
                    } else {
                        if (!item.Data) item.Data = {};
                        item.Data.IsUnlocked = true;
                    }
                } else {
                    if (item && item.Data) item.Data.IsUnlocked = false;
                }
            }
        },
        {
            name: "丝弹 (雪山版)",
            type: "boolean",
            trueText: "已获取",
            falseText: "未获取",
            desc: "可额外获取<b>雪山</b>自己修复的丝弹",
            getValue: (save) => save.Tools?.savedData?.find(t => t.Name === "WebShot Weaver")?.Data?.IsUnlocked,
            setValue: (save, val) => {
                const toolName = "WebShot Weaver";
                if (!save.Tools?.savedData) return;
                
                let item = save.Tools.savedData.find(t => t.Name === toolName);
                if (val) {
                    if (!item) {
                        save.Tools.savedData.push({
                            "Name": toolName,
                            "Data": {
                                "IsUnlocked": true,
                                "IsHidden": false,
                                "HasBeenSeen": true,
                                "HasBeenSelected": false,
                                "AmountLeft": 0
                            }
                        });
                    } else {
                        if (!item.Data) item.Data = {};
                        item.Data.IsUnlocked = true;
                    }
                } else {
                    if (item && item.Data) item.Data.IsUnlocked = false;
                }
            }
        },
        {
            name: "丝弹 (建筑师版)",
            type: "boolean",
            trueText: "已获取",
            falseText: "未获取",
            desc: "可额外获取<b>建筑师</b>改装的丝弹",
            getValue: (save) => save.Tools?.savedData?.find(t => t.Name === "WebShot Architect")?.Data?.IsUnlocked,
            setValue: (save, val) => {
                const toolName = "WebShot Architect";
                if (!save.Tools?.savedData) return;
                
                let item = save.Tools.savedData.find(t => t.Name === toolName);
                if (val) {
                    if (!item) {
                        save.Tools.savedData.push({
                            "Name": toolName,
                            "Data": {
                                "IsUnlocked": true,
                                "IsHidden": false,
                                "HasBeenSeen": true,
                                "HasBeenSelected": false,
                                "AmountLeft": 0
                            }
                        });
                    } else {
                        if (!item.Data) item.Data = {};
                        item.Data.IsUnlocked = true;
                    }
                } else {
                    if (item && item.Data) item.Data.IsUnlocked = false;
                }
            }
        },
        {
            name: "丝弹 (熔炉之女版)",
            type: "boolean",
            trueText: "已获取",
            falseText: "未获取",
            desc: "可额外获取<b>熔炉之女</b>改装的丝弹",
            getValue: (save) => save.Tools?.savedData?.find(t => t.Name === "WebShot Forge")?.Data?.IsUnlocked,
            setValue: (save, val) => {
                const toolName = "WebShot Forge";
                if (!save.Tools?.savedData) return;
                
                let item = save.Tools.savedData.find(t => t.Name === toolName);
                if (val) {
                    if (!item) {
                        save.Tools.savedData.push({
                            "Name": toolName,
                            "Data": {
                                "IsUnlocked": true,
                                "IsHidden": false,
                                "HasBeenSeen": true,
                                "HasBeenSelected": false,
                                "AmountLeft": 0
                            }
                        });
                    } else {
                        if (!item.Data) item.Data = {};
                        item.Data.IsUnlocked = true;
                    }
                } else {
                    if (item && item.Data) item.Data.IsUnlocked = false;
                }
            }
        }
    ],

    completionMap: [
        {
            category: "黄色工具",
            unit: 1,
            items: [
                { 
                    name: "罗盘", 
                    checkTools: (toolsMap) => toolsMap["Compass"]?.IsUnlocked, 
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/9/92/Compass.png",
                    wiki: "https://hkss.huijiwiki.com/wiki/罗盘"
                },
                { 
                    name: "碎壳坠", 
                    checkTools: (toolsMap) => toolsMap["Bone Necklace"]?.IsUnlocked, 
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/f/f2/Shard_Pendant.png",
                    wiki: "https://hkss.huijiwiki.com/wiki/碎壳坠" 
                },
                { 
                    name: "磁石胸针", 
                    checkTools: (toolsMap) => toolsMap["Rosary Magnet"]?.IsUnlocked, 
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/2/22/Magnetite_Brooch.png",
                    wiki: "https://hkss.huijiwiki.com/wiki/磁石胸针" 
                },
                { 
                    name: "负重环带", 
                    checkTools: (toolsMap) => toolsMap["Weighted Anklet"]?.IsUnlocked, 
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/e/ee/Weighted_Belt.png",
                    wiki: "https://hkss.huijiwiki.com/wiki/负重环带" 
                },
                { 
                    name: "棘刺手环", 
                    checkTools: (toolsMap) => toolsMap["Barbed Wire"]?.IsUnlocked, 
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/5/5e/Barbed_Bracelet.png",
                    wiki: "https://hkss.huijiwiki.com/wiki/棘刺手环" 
                },
                { 
                    type: "group",
                    items: [
                        {
                            name: "亡虫囊", 
                            checkTools: (toolsMap) => toolsMap["Dead Mans Purse"]?.IsUnlocked, 
                            icon: "https://huiji-public.huijistatic.com/hkss/uploads/f/fc/Dead_Bug%27s_Purse.png",
                            wiki: "https://hkss.huijiwiki.com/wiki/亡虫囊" 
                        },
                        {
                            name: "壳囊",
                            checkTools: (toolsMap) => toolsMap["Shell Satchel"]?.IsUnlocked,
                            icon: "https://huiji-public.huijistatic.com/hkss/uploads/a/ad/Shell_Satchel.png",
                            wiki: "https://hkss.huijiwiki.com/wiki/壳囊"
                        }
                    ]
                },
                { 
                    name: "磁石骰", 
                    checkTools: (toolsMap) => toolsMap["Magnetite Dice"]?.IsUnlocked, 
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/3/3a/Magnetite_Dice.png",
                    wiki: "https://hkss.huijiwiki.com/wiki/磁石骰" 
                },
                { 
                    name: "迅捷脊锁", 
                    checkTools: (toolsMap) => toolsMap["Scuttlebrace"]?.IsUnlocked, 
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/0/05/Scuttlebrace.png",
                    wiki: "https://hkss.huijiwiki.com/wiki/迅捷脊锁" 
                },
                { 
                    name: "登极握爪", 
                    checkTools: (toolsMap) => toolsMap["Wallcling"]?.IsUnlocked, 
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/f/fe/Ascendants_Grip.png",
                    wiki: "https://hkss.huijiwiki.com/wiki/登极握爪" 
                },
                { 
                    name: "蛛丝弦", 
                    checkTools: (toolsMap) => toolsMap["Musician Charm"]?.IsUnlocked, 
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/b/bf/Spider_Strings.png",
                    wiki: "https://hkss.huijiwiki.com/wiki/蛛丝弦" 
                },
                { 
                    name: "丝速脚环", 
                    checkTools: (toolsMap) => toolsMap["Sprintmaster"]?.IsUnlocked, 
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/b/b3/Silkspeed_Anklets.png",
                    wiki: "https://hkss.huijiwiki.com/wiki/丝速脚环" 
                },
                { 
                    name: "窃者印记", 
                    checkTools: (toolsMap) => toolsMap["Thief Charm"]?.IsUnlocked, 
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/8/80/Thiefs_Mark.png",
                    wiki: "https://hkss.huijiwiki.com/wiki/窃者印记" 
                },
            ]
        },
        {
            category: "红色工具",
            unit: 1,
            items: [
                { 
                    name: "直针", 
                    checkTools: (toolsMap) => toolsMap["Straight Pin"]?.IsUnlocked, 
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/0/03/Straight_Pin.png",
                    wiki: "https://hkss.huijiwiki.com/wiki/直针" 
                },
                { 
                    name: "三重镖", 
                    checkTools: (toolsMap) => toolsMap["Tri Pin"]?.IsUnlocked, 
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/a/a6/Tri-Pins.png",
                    wiki: "https://hkss.huijiwiki.com/wiki/三重镖" 
                },
                { 
                    name: "蛰刺碎片", 
                    checkTools: (toolsMap) => toolsMap["Sting Shard"]?.IsUnlocked, 
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/6/69/Sting_Shard.png",
                    wiki: "https://hkss.huijiwiki.com/wiki/蛰刺碎片" 
                },
                { 
                    name: "钉刺", 
                    checkTools: (toolsMap) => toolsMap["Tack"]?.IsUnlocked, 
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/e/ef/Tacks.png",
                    wiki: "https://hkss.huijiwiki.com/wiki/钉刺" 
                },
                { 
                    name: "长针", 
                    checkTools: (toolsMap) => toolsMap["Harpoon"]?.IsUnlocked, 
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/c/cb/Longpin.png",
                    wiki: "https://hkss.huijiwiki.com/wiki/长针" 
                },
                { 
                    type: "group",
                    items: [
                        {
                            name: "弧爪", 
                            checkTools: (toolsMap) => toolsMap["Curve Claws"]?.IsUnlocked, 
                            icon: "https://huiji-public.huijistatic.com/hkss/uploads/2/20/Curveclaw.png",
                            wiki: "https://hkss.huijiwiki.com/wiki/弧爪" 
                        },
                        {
                            name: "曲镰",
                            checkTools: (toolsMap) => toolsMap["Curve Claws Upgraded"]?.IsUnlocked,
                            icon: "https://huiji-public.huijistatic.com/hkss/uploads/6/60/Curvesickle.png",
                            wiki: "https://hkss.huijiwiki.com/wiki/曲镰"
                        }
                    ]
                },
                { 
                    name: "投掷环", 
                    checkTools: (toolsMap) => toolsMap["Shakra Ring"]?.IsUnlocked, 
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/2/2b/Throwing_Ring.png",
                    wiki: "https://hkss.huijiwiki.com/wiki/投掷环" 
                },
                { 
                    name: "爆燃囊", 
                    checkTools: (toolsMap) => toolsMap["Pimpilo"]?.IsUnlocked, 
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/b/b0/Pimpillo.png",
                    wiki: "https://hkss.huijiwiki.com/wiki/爆燃囊" 
                },
                { 
                    name: "螺切刃", 
                    checkTools: (toolsMap) => toolsMap["Conch Drill"]?.IsUnlocked, 
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/0/0f/Conchcutter.png",
                    wiki: "https://hkss.huijiwiki.com/wiki/螺切刃" 
                },
                {
                    type: "group",
                    items: [
                        {
                            name: "丝弹", 
                            checkTools: (toolsMap) => toolsMap["WebShot Weaver"]?.IsUnlocked, 
                            icon: "https://huiji-thumb.huijistatic.com/hkss/uploads/thumb/b/b3/Silkshot.png/72px-Silkshot.png",
                            wiki: "https://hkss.huijiwiki.com/wiki/丝弹" 
                        },
                        {
                            name: "丝弹", 
                            checkTools: (toolsMap) => toolsMap["WebShot Architect"]?.IsUnlocked, 
                            icon: "https://huiji-thumb.huijistatic.com/hkss/uploads/thumb/3/32/Silkshot%28Twelfth_Architect%29.png/72px-Silkshot%28Twelfth_Architect%29.png",
                            wiki: "https://hkss.huijiwiki.com/wiki/丝弹" 
                        },
                        {
                            name: "丝弹", 
                            checkTools: (toolsMap) => toolsMap["WebShot Forge"]?.IsUnlocked, 
                            icon: "https://huiji-thumb.huijistatic.com/hkss/uploads/thumb/b/b9/Silkshot%28Forge_Daughter%29.png/72px-Silkshot%28Forge_Daughter%29.png",
                            wiki: "https://hkss.huijiwiki.com/wiki/丝弹" 
                        }
                    ]
                },
                { 
                    name: "掘洞钻", 
                    checkTools: (toolsMap) => toolsMap["Screw Attack"]?.IsUnlocked, 
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/5/59/Delvers_Drill.png",
                    wiki: "https://hkss.huijiwiki.com/wiki/掘洞钻" 
                },
                { 
                    name: "机轮刃", 
                    checkTools: (toolsMap) => toolsMap["Cogwork Saw"]?.IsUnlocked, 
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/8/8e/Cogwork_Wheel.png",
                    wiki: "https://hkss.huijiwiki.com/wiki/机轮刃" 
                },
                { 
                    name: "齿轮蜂", 
                    checkTools: (toolsMap) => toolsMap["Cogwork Flier"]?.IsUnlocked, 
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/b/ba/Cogfly.png",
                    wiki: "https://hkss.huijiwiki.com/wiki/齿轮蜂" 
                },
                { 
                    name: "念珠炮", 
                    checkTools: (toolsMap) => toolsMap["Rosary Cannon"]?.IsUnlocked, 
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/2/25/Rosary_Cannon_Loaded.png",
                    wiki: "https://hkss.huijiwiki.com/wiki/念珠炮" 
                },
                { 
                    name: "电枢球", 
                    checkTools: (toolsMap) => toolsMap["Lightning Rod"]?.IsUnlocked, 
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/7/75/Voltvessels.png",
                    wiki: "https://hkss.huijiwiki.com/wiki/电枢球" 
                },
                { 
                    name: "燧石板", 
                    checkTools: (toolsMap) => toolsMap["Flintstone"]?.IsUnlocked, 
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/3/37/Flintslate.png",
                    wiki: "https://hkss.huijiwiki.com/wiki/燧石板" 
                },
                { 
                    name: "跳蚤秘酿", 
                    checkTools: (toolsMap) => toolsMap["Flea Brew"]?.IsUnlocked, 
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/d/d0/Flea_Brew.png",
                    wiki: "https://hkss.huijiwiki.com/wiki/跳蚤秘酿" 
                },
                { 
                    name: "生质液瓶", 
                    checkTools: (toolsMap) => toolsMap["Lifeblood Syringe"]?.IsUnlocked, 
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/8/82/Plasmium_Phial.png",
                    wiki: "https://hkss.huijiwiki.com/wiki/生质液瓶" 
                },
            ]
        },
        {
            category: "蓝色工具",
            unit: 1,
            items: [
                { 
                    type: "group",
                    items: [
                        {
                            name: "德鲁伊之眼", 
                            checkTools: (toolsMap) => toolsMap["Mosscreep Tool 1"]?.IsUnlocked, 
                            icon: "https://huiji-public.huijistatic.com/hkss/uploads/1/13/Druid%27s_Eye.png",
                            wiki: "https://hkss.huijiwiki.com/wiki/德鲁伊之眼" 
                        },
                        {
                            name: "德鲁伊双瞳",
                            checkTools: (toolsMap) => toolsMap["Mosscreep Tool 2"]?.IsUnlocked,
                            icon: "https://huiji-public.huijistatic.com/hkss/uploads/c/c2/Druid%27s_Eyes.png",
                            wiki: "https://hkss.huijiwiki.com/wiki/德鲁伊双瞳"
                        }
                    ]
                },
                { 
                    name: "熔岩钟", 
                    checkTools: (toolsMap) => toolsMap["Lava Charm"]?.IsUnlocked, 
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/7/72/Magma_Bell.png",
                    wiki: "https://hkss.huijiwiki.com/wiki/熔岩钟" 
                },
                { 
                    name: "护佑钟", 
                    checkTools: (toolsMap) => toolsMap["Bell Bind"]?.IsUnlocked, 
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/8/8c/Warding_Bell.png",
                    wiki: "https://hkss.huijiwiki.com/wiki/护佑钟" 
                },
                { 
                    name: "花芯囊", 
                    checkTools: (toolsMap) => toolsMap["Poison Pouch"]?.IsUnlocked, 
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/8/82/Pollip_Pouch.png",
                    wiki: "https://hkss.huijiwiki.com/wiki/花芯囊" 
                },
                { 
                    name: "碎面甲", 
                    checkTools: (toolsMap) => toolsMap["Fractured Mask"]?.IsUnlocked, 
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/5/51/Fractured_Mask.png",
                    wiki: "https://hkss.huijiwiki.com/wiki/碎面甲" 
                },
                { 
                    name: "多重缚丝器", 
                    checkTools: (toolsMap) => toolsMap["Multibind"]?.IsUnlocked, 
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/1/19/Multibinder.png",
                    wiki: "https://hkss.huijiwiki.com/wiki/多重缚丝器" 
                },
                { 
                    name: "织光仪", 
                    checkTools: (toolsMap) => toolsMap["White Ring"]?.IsUnlocked, 
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/5/5f/Weavelight.png",
                    wiki: "https://hkss.huijiwiki.com/wiki/织光仪" 
                },
                { 
                    name: "锯齿环", 
                    checkTools: (toolsMap) => toolsMap["Brolly Spike"]?.IsUnlocked, 
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/4/45/Sawtooth_Circlet.png",
                    wiki: "https://hkss.huijiwiki.com/wiki/锯齿环" 
                },
                { 
                    name: "注丝套针", 
                    checkTools: (toolsMap) => toolsMap["Quickbind"]?.IsUnlocked, 
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/d/dd/Injector_Band.png",
                    wiki: "https://hkss.huijiwiki.com/wiki/注丝套针" 
                },
                { 
                    name: "储丝延展器", 
                    checkTools: (toolsMap) => toolsMap["Spool Extender"]?.IsUnlocked, 
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/1/17/Spool_Extender.png",
                    wiki: "https://hkss.huijiwiki.com/wiki/储丝延展器" 
                },
                { 
                    name: "储备缚丝", 
                    checkTools: (toolsMap) => toolsMap["Reserve Bind"]?.IsUnlocked, 
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/1/13/Reserve_Bind.png",
                    wiki: "https://hkss.huijiwiki.com/wiki/储备缚丝" 
                },
                { 
                    type: "group",
                    items: [
                        {
                            name: "爪镜", 
                            checkTools: (toolsMap) => toolsMap["Dazzle Bind"]?.IsUnlocked, 
                            icon: "https://huiji-public.huijistatic.com/hkss/uploads/f/fe/Claw_Mirror.png",
                            wiki: "https://hkss.huijiwiki.com/wiki/爪镜" 
                        },
                        {
                            name: "双生爪镜",
                            checkTools: (toolsMap) => toolsMap["Dazzle Bind Upgraded"]?.IsUnlocked,
                            icon: "https://huiji-public.huijistatic.com/hkss/uploads/7/75/Claw_Mirrors.png",
                            wiki: "https://hkss.huijiwiki.com/wiki/双生爪镜"
                        }
                    ]
                },
                { 
                    name: "记忆晶石", 
                    checkTools: (toolsMap) => toolsMap["Revenge Crystal"]?.IsUnlocked, 
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/6/6b/Memory_Crystal.png",
                    wiki: "https://hkss.huijiwiki.com/wiki/记忆晶石" 
                },
                { 
                    name: "撬赃钩", 
                    checkTools: (toolsMap) => toolsMap["Thief Claw"]?.IsUnlocked, 
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/e/eb/Snitch_Pick.png",
                    wiki: "https://hkss.huijiwiki.com/wiki/撬赃钩" 
                },
                { 
                    name: "伏特丝", 
                    checkTools: (toolsMap) => toolsMap["Zap Imbuement"]?.IsUnlocked, 
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/c/c4/Volt_Filament.png",
                    wiki: "https://hkss.huijiwiki.com/wiki/伏特丝" 
                },
                { 
                    name: "速射索", 
                    checkTools: (toolsMap) => toolsMap["Quick Sling"]?.IsUnlocked, 
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/4/4a/Quick_Sling.png",
                    wiki: "https://hkss.huijiwiki.com/wiki/速射索" 
                },
                { 
                    name: "净界花环", 
                    checkTools: (toolsMap) => toolsMap["Maggot Charm"]?.IsUnlocked, 
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/c/c2/Wreath_of_Purity.png",
                    wiki: "https://hkss.huijiwiki.com/wiki/净界花环" 
                },
                { 
                    name: "长爪", 
                    checkTools: (toolsMap) => toolsMap["Longneedle"]?.IsUnlocked, 
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/7/73/Longclaw.png",
                    wiki: "https://hkss.huijiwiki.com/wiki/长爪" 
                },
                { 
                    name: "灵火提灯", 
                    checkTools: (toolsMap) => toolsMap["Wisp Lantern"]?.IsUnlocked, 
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/8/80/Wispfire_Lantern.png",
                    wiki: "https://hkss.huijiwiki.com/wiki/灵火提灯" 
                },
                { 
                    name: "蚤母卵", 
                    checkTools: (toolsMap) => toolsMap["Flea Charm"]?.IsUnlocked, 
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/a/a4/Egg_of_Flealia.png",
                    wiki: "https://hkss.huijiwiki.com/wiki/蚤母卵" 
                },
                { 
                    name: "针徽", 
                    checkTools: (toolsMap) => toolsMap["Pinstress Tool"]?.IsUnlocked, 
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/5/50/Pin_Badge.png",
                    wiki: "https://hkss.huijiwiki.com/wiki/针徽" 
                },
            ]
        },
        {
            category: "工具袋升级",
            unit: 1,
            max: 4,
            key: "ToolPouchUpgrades",
            items: [
                { name: "+1", icon: "https://huiji-public.huijistatic.com/hkss/uploads/e/e9/Tool_Pouch.png", wiki: "https://hkss.huijiwiki.com/wiki/工具袋" },
                { name: "+2", icon: "https://huiji-public.huijistatic.com/hkss/uploads/e/e9/Tool_Pouch.png", wiki: "https://hkss.huijiwiki.com/wiki/工具袋" },
                { name: "+3", icon: "https://huiji-public.huijistatic.com/hkss/uploads/e/e9/Tool_Pouch.png", wiki: "https://hkss.huijiwiki.com/wiki/工具袋" },
                { name: "+4", icon: "https://huiji-public.huijistatic.com/hkss/uploads/e/e9/Tool_Pouch.png", wiki: "https://hkss.huijiwiki.com/wiki/工具袋" }
            ]
        },
        {
            category: "制作匣升级",
            unit: 1,
            max: 4,
            key: "ToolKitUpgrades",
            items: [
                { name: "+1", icon: "https://huiji-public.huijistatic.com/hkss/uploads/5/5d/Crafting_Kit.png", wiki: "https://hkss.huijiwiki.com/wiki/制作匣" },
                { name: "+2", icon: "https://huiji-public.huijistatic.com/hkss/uploads/5/5d/Crafting_Kit.png", wiki: "https://hkss.huijiwiki.com/wiki/制作匣" },
                { name: "+3", icon: "https://huiji-public.huijistatic.com/hkss/uploads/5/5d/Crafting_Kit.png", wiki: "https://hkss.huijiwiki.com/wiki/制作匣" },
                { name: "+4", icon: "https://huiji-public.huijistatic.com/hkss/uploads/5/5d/Crafting_Kit.png", wiki: "https://hkss.huijiwiki.com/wiki/制作匣" }
            ]
        },
        {
            category: "丝技",
            unit: 1,
            items: [
                { 
                    name: "丝之矛", 
                    checkTools: (toolsMap) => toolsMap["Silk Spear"]?.IsUnlocked, 
                    icon: "https://huiji-thumb.huijistatic.com/hkss/uploads/thumb/a/a4/Icon_SS_Silkspear.png/438px-Icon_SS_Silkspear.png",
                    wiki: "https://hkss.huijiwiki.com/wiki/丝之矛" 
                },
                { 
                    name: "灵丝风暴", 
                    checkTools: (toolsMap) => toolsMap["Thread Sphere"]?.IsUnlocked, 
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/8/8c/Icon_SS_Thread_Storm.png",
                    wiki: "https://hkss.huijiwiki.com/wiki/灵丝风暴" 
                },
                { 
                    name: "十字绣", 
                    checkTools: (toolsMap) => toolsMap["Parry"]?.IsUnlocked, 
                    icon: "https://huiji-thumb.huijistatic.com/hkss/uploads/thumb/2/25/Icon_SS_Cross_Stitch.png/438px-Icon_SS_Cross_Stitch.png",
                    wiki: "https://hkss.huijiwiki.com/wiki/十字绣" 
                },
                { 
                    name: "丝刃镖", 
                    checkTools: (toolsMap) => toolsMap["Silk Charge"]?.IsUnlocked, 
                    icon: "https://huiji-thumb.huijistatic.com/hkss/uploads/thumb/8/87/Icon_SS_Sharpdart.png/438px-Icon_SS_Sharpdart.png",
                    wiki: "https://hkss.huijiwiki.com/wiki/丝刃镖" 
                },
                { 
                    name: "符文之怒", 
                    checkTools: (toolsMap) => toolsMap["Silk Bomb"]?.IsUnlocked, 
                    icon: "https://huiji-thumb.huijistatic.com/hkss/uploads/thumb/9/91/Icon_SS_Rune_Rage.png/438px-Icon_SS_Rune_Rage.png",
                    wiki: "https://hkss.huijiwiki.com/wiki/符文之怒" 
                },
                { 
                    name: "苍白之爪", 
                    checkTools: (toolsMap) => toolsMap["Silk Boss Needle"]?.IsUnlocked, 
                    icon: "https://huiji-thumb.huijistatic.com/hkss/uploads/thumb/d/d9/Icon_SS_Pale_Nails.png/408px-Icon_SS_Pale_Nails.png",
                    wiki: "https://hkss.huijiwiki.com/wiki/苍白之爪" 
                },
            ]
        },
        {
            category: "丝之心",
            unit: 1,
            items: [
                { 
                    name: "髓骨洞窟-钟道兽", 
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/9/93/Bell_Beast_Idle.png",
                    wiki: "https://hkss.huijiwiki.com/wiki/丝之心",
                    sceneCheck: { scene: "Memory_Silk_Heart_BellBeast", id: "glow_rim_Remasker", type: "bool" },
                },
                { 
                    name: "白愈厅-失缚怨魂", 
                    icon: "https://huiji-thumb.huijistatic.com/hkss/uploads/thumb/e/e2/B_The_Unravelled.png/438px-B_The_Unravelled.png",
                    wiki: "https://hkss.huijiwiki.com/wiki/丝之心",
                    sceneCheck: { scene: "Memory_Silk_Heart_WardBoss", id: "glow_rim_Remasker", type: "bool" },
                },
                { 
                    name: "摇篮圣所-蕾丝", 
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/e/e6/B_Lace.png",
                    wiki: "https://hkss.huijiwiki.com/wiki/丝之心",
                    sceneCheck: { scene: "Memory_Silk_Heart_LaceTower", id: "glow_rim_Remasker", type: "bool" },
                },
            ]
        },
        {
            category: "纹章",
            unit: 1,
            items: [
                { 
                    name: "收割者纹章", 
                    checkCreasts: (creastsMap) => creastsMap["Reaper"]?.IsUnlocked, 
                    icon: "https://huiji-thumb.huijistatic.com/hkss/uploads/thumb/0/0c/Reaper_Crest_Inventory.png/438px-Reaper_Crest_Inventory.png",
                    wiki: "https://hkss.huijiwiki.com/wiki/收割者纹章" 
                },
                { 
                    name: "漫游者纹章", 
                    checkCreasts: (creastsMap) => creastsMap["Wanderer"]?.IsUnlocked, 
                    icon: "https://huiji-thumb.huijistatic.com/hkss/uploads/thumb/5/5e/Wanderer_Crest_Inventory.png/322px-Wanderer_Crest_Inventory.png",
                    wiki: "https://hkss.huijiwiki.com/wiki/漫游者纹章" 
                },
                { 
                    name: "野兽纹章", 
                    checkCreasts: (creastsMap) => creastsMap["Warrior"]?.IsUnlocked, 
                    icon: "https://huiji-thumb.huijistatic.com/hkss/uploads/thumb/b/b9/Beast_Crest_Inventory.png/438px-Beast_Crest_Inventory.png",
                    wiki: "https://hkss.huijiwiki.com/wiki/野兽纹章" 
                },
                { 
                    name: "建筑师纹章", 
                    checkCreasts: (creastsMap) => creastsMap["Toolmaster"]?.IsUnlocked, 
                    icon: "https://huiji-thumb.huijistatic.com/hkss/uploads/thumb/d/d4/Architect_Crest_Inventory.png/412px-Architect_Crest_Inventory.png",
                    wiki: "https://hkss.huijiwiki.com/wiki/建筑师纹章" 
                },
                { 
                    name: "巫妪纹章", 
                    checkCreasts: (creastsMap) => creastsMap["Witch"]?.IsUnlocked, 
                    icon: "https://huiji-thumb.huijistatic.com/hkss/uploads/thumb/d/d0/Witch_Crest_Inventory.png/426px-Witch_Crest_Inventory.png",
                    wiki: "https://hkss.huijiwiki.com/wiki/巫妪纹章" 
                },
                { 
                    name: "萨满纹章", 
                    checkCreasts: (creastsMap) => creastsMap["Spell"]?.IsUnlocked, 
                    icon: "https://huiji-thumb.huijistatic.com/hkss/uploads/thumb/d/d8/Shaman_Crest_Inventory.png/435px-Shaman_Crest_Inventory.png",
                    wiki: "https://hkss.huijiwiki.com/wiki/萨满纹章" 
                },
            ]
        },
        {
            category: "能力",
            unit: 1,
            items: [
                { 
                    key: "hasDash", 
                    name: "疾风步", 
                    icon: "https://huiji-thumb.huijistatic.com/hkss/uploads/thumb/f/f2/Icon_SS_Swift_Step_Art.png/438px-Icon_SS_Swift_Step_Art.png",
                    wiki: "https://hkss.huijiwiki.com/wiki/疾风步" 
                },
                { 
                    key: "hasWalljump", 
                    name: "蛛攀术", 
                    icon: "https://huiji-thumb.huijistatic.com/hkss/uploads/thumb/3/3b/Icon_SS_Cling_Grip_Art.png/357px-Icon_SS_Cling_Grip_Art.png",
                    wiki: "https://hkss.huijiwiki.com/wiki/蛛攀术" 
                },
                { 
                    key: "hasHarpoonDash", 
                    name: "飞针冲刺", 
                    icon: "https://huiji-thumb.huijistatic.com/hkss/uploads/thumb/6/6f/Icon_SS_Clawline_Art.png/438px-Icon_SS_Clawline_Art.png",
                    wiki: "https://hkss.huijiwiki.com/wiki/飞针冲刺" 
                },
                { 
                    key: "hasSuperJump", 
                    name: "灵丝升腾", 
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/e/e8/Icon_SS_Silk_Soar_Art.png",
                    wiki: "https://hkss.huijiwiki.com/wiki/灵丝升腾" 
                },
                { 
                    key: "hasChargeSlash", 
                    name: "蓄力斩", 
                    icon: "https://huiji-thumb.huijistatic.com/hkss/uploads/thumb/8/8e/Icon_SS_Needle_Strike_Art.png/438px-Icon_SS_Needle_Strike_Art.png",
                    wiki: "https://hkss.huijiwiki.com/wiki/蓄力斩" 
                },
                { 
                    key: "hasNeedolin", 
                    name: "织忆弦针", 
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/c/c0/Icon_SS_Needolin_Art.png",
                    wiki: "https://hkss.huijiwiki.com/wiki/织忆弦针" 
                },
                { 
                    key: "HasBoundCrestUpgrader", 
                    name: "风铃瑶", 
                    icon: "https://huiji-thumb.huijistatic.com/hkss/uploads/thumb/0/00/Icon_SS_Sylphsong_Art.png/438px-Icon_SS_Sylphsong_Art.png",
                    wiki: "https://hkss.huijiwiki.com/wiki/%E9%A3%8E%E7%81%B5%E8%B0%A3" 
                },
            ]
        },
        {
            category: "面具",
            unit: 1,
            max: 5,
            key: "maxHealthBase",
            items: [
                { name: "+1", icon: "https://huiji-thumb.huijistatic.com/hkss/uploads/thumb/5/56/SS_Ancient_Mask.png", wiki: "https://hkss.huijiwiki.com/wiki/面具碎片_(丝之歌)" },
                { name: "+2", icon: "https://huiji-thumb.huijistatic.com/hkss/uploads/thumb/5/56/SS_Ancient_Mask.png", wiki: "https://hkss.huijiwiki.com/wiki/面具碎片_(丝之歌)" },
                { name: "+3", icon: "https://huiji-thumb.huijistatic.com/hkss/uploads/thumb/5/56/SS_Ancient_Mask.png", wiki: "https://hkss.huijiwiki.com/wiki/面具碎片_(丝之歌)" },
                { name: "+4", icon: "https://huiji-thumb.huijistatic.com/hkss/uploads/thumb/5/56/SS_Ancient_Mask.png", wiki: "https://hkss.huijiwiki.com/wiki/面具碎片_(丝之歌)" },
                { name: "+5", icon: "https://huiji-thumb.huijistatic.com/hkss/uploads/thumb/5/56/SS_Ancient_Mask.png", wiki: "https://hkss.huijiwiki.com/wiki/面具碎片_(丝之歌)" }
            ],
            transform(value) {
                return value - 5;
            },
        },
        {
            category: "面具碎片",
            unit: 0,
            items: [
                // === NPC ===
                { 
                    name: "骸底镇商店", 
                    key: "PurchasedBonebottomHeartPiece",
                    desc: "花费300念珠在骸底镇佩珀处购买<br>若未购买，到第三幕时，则需从蚀阶中格林德尔处购买",
                    locationImage: "https://huiji-public.huijistatic.com/hkss/uploads/4/4f/Mapshot_SS_Pebb.png",
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/2/2c/Mask_Shard_SS.png",
                    unit: 0
                },
                { 
                    name: "圣歌盟地商店", 
                    key: "MerchantEnclaveShellFragment",
                    desc: "花费750念珠在圣歌盟地购买<br>完成任务商贾无踪后朱比拉娜会在圣歌盟地出售",
                    locationImage: "https://huiji-public.huijistatic.com/hkss/uploads/4/4f/Mapshot_SS_Pebb.png",
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/2/2c/Mask_Shard_SS.png",
                    unit: 0
                },
                { 
                    name: "暴怒兽蝇祈愿", 
                    desc: "完成祈愿<b>暴怒兽蝇</b>的奖励，需要击败第一只兽蝇与第四圣咏团并且进入纺络后在钟心镇接取",
                    customCheck: (save) => save.QuestCompletionData?.savedData?.find(t => t.Name === "Beastfly Hunt")?.Data?.IsCompleted,
                    locationImage: "https://huiji-public.huijistatic.com/hkss/uploads/3/3b/Mapshot_SS_Bellhart_Wishwall.png",
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/2/2c/Mask_Shard_SS.png",
                    unit: 0
                },
                { 
                    name: "隐秘猎手祈愿", 
                    desc: "与卡梅莉塔交谈或使用深邃挽歌进入过她的记忆后，在钟心镇接取祈愿",
                    customCheck: (save) => save.QuestCompletionData?.savedData?.find(t => t.Name === "Ant Trapper")?.Data?.IsCompleted,
                    locationImage: "https://huiji-public.huijistatic.com/hkss/uploads/3/3b/Mapshot_SS_Bellhart_Wishwall.png",
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/2/2c/Mask_Shard_SS.png",
                    unit: 0
                },
                { 
                    name: "竞速冠军祈愿", 
                    desc: "完成祈愿<b>纺络竞速冠军</b>，在飞毛腿斯威夫特设置的第三轮赛跑比赛中获胜",
                    customCheck: (save) => save.QuestCompletionData?.savedData?.find(t => t.Name === "Sprintmaster Race")?.Data?.IsCompleted,
                    locationImage: "https://huiji-public.huijistatic.com/hkss/uploads/d/d8/Mapshot_SS_Sprintmaster_Swift_01.png",
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/2/2c/Mask_Shard_SS.png",
                    unit: 0
                },
                { 
                    name: "暗蚀之心祈愿", 
                    desc: "完成主线任务寻觅：等候终局的暗蚀之心祈愿，在钟心镇接取",
                    customCheck: (save) => save.QuestCompletionData?.savedData?.find(t => t.Name === "Black Thread Pt5 Heart")?.Data?.IsCompleted,
                    locationImage: "https://huiji-public.huijistatic.com/hkss/uploads/3/3b/Mapshot_SS_Bellhart_Wishwall.png",
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/2/2c/Mask_Shard_SS.png",
                    unit: 0
                },

                // === Scene Data ===
                { 
                    name: "沙噬虫道", 
                    desc: "在沙噬虫道简单钥匙门的下方获取，在一堵易碎墙壁的后方",
                    locationImage: "https://huiji-public.huijistatic.com/hkss/uploads/a/a8/Mapshot_SS_Mask_Shard_02.png",
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/2/2c/Mask_Shard_SS.png",
                    sceneCheck: { scene: "Crawl_02", id: "Heart Piece", type: "bool" },
                    unit: 0
                },
                { 
                    name: "深坞", 
                    desc: "在髓骨洞窟和深坞中间的上通道",
                    locationImage: "https://huiji-public.huijistatic.com/hkss/uploads/e/e2/Mapshot_SS_Mask_Shard_03.png",
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/2/2c/Mask_Shard_SS.png",
                    sceneCheck: { scene: "Dock_08", id: "Heart Piece", type: "bool" },
                    unit: 0
                },
                { 
                    name: "远野", 
                    desc: "在远野织姬左上角的区域获取，需要飘泊者披风",
                    locationImage: "https://huiji-public.huijistatic.com/hkss/uploads/7/71/Mapshot_SS_Mask_Shard_04.png",
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/2/2c/Mask_Shard_SS.png",
                    sceneCheck: { scene: "Bone_East_20", id: "Heart Piece", type: "bool" },
                    unit: 0
                },
                { 
                    name: "甲木林", 
                    desc: "在甲木林钟道站右边，需要完成平台跳跃挑战，中间有一堵易碎墙壁",
                    locationImage: "https://huiji-public.huijistatic.com/hkss/uploads/f/f1/Mapshot_SS_Mask_Shard_05.png",
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/2/2c/Mask_Shard_SS.png",
                    sceneCheck: { scene: "Shellwood_14", id: "Heart Piece", type: "bool" },
                    unit: 0
                },
                { 
                    name: "圣堡机枢核心", 
                    desc: "圣堡机枢核心下半部分左边通道尽头",
                    locationImage: "https://huiji-public.huijistatic.com/hkss/uploads/d/d6/Mapshot_SS_Mask_Shard_08.png",
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/2/2c/Mask_Shard_SS.png",
                    sceneCheck: { scene: "Song_09", id: "Heart Piece", type: "bool" },
                    unit: 0
                },
                { 
                    name: "低语书库", 
                    desc: "需要解密低语书库的移动方块",
                    locationImage: "https://huiji-public.huijistatic.com/hkss/uploads/7/79/Mapshot_SS_Mask_Shard_09.png",
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/2/2c/Mask_Shard_SS.png",
                    sceneCheck: { scene: "Library_05", id: "Heart Piece", type: "bool" },
                    unit: 0
                },
                { 
                    name: "雪灵山", 
                    desc: "雪灵山左下角，需要雪灵披风",
                    locationImage: "https://huiji-public.huijistatic.com/hkss/uploads/2/24/Mapshot_SS_Mask_Shard_12.png",
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/2/2c/Mask_Shard_SS.png",
                    sceneCheck: { scene: "Peak_04c", id: "Heart Piece", type: "bool" },
                    unit: 0
                },
                { 
                    name: "远野东部", 
                    desc: "远野东部的骨头建筑内，需要完成战斗和岩浆逃生",
                    locationImage: "https://huiji-public.huijistatic.com/hkss/uploads/5/57/Mapshot_SS_Mask_Shard_11.png",
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/2/2c/Mask_Shard_SS.png",
                    sceneCheck: { scene: "Bone_East_LavaChallenge", id: "Heart Piece (1)", type: "bool" },
                    unit: 0
                },
                { 
                    name: "阿特拉织巢", 
                    desc: "阿特拉织巢的中部隐藏区域往右边的通道，需要织忆弦针",
                    locationImage: "https://huiji-public.huijistatic.com/hkss/uploads/c/c2/Mapshot_SS_Mask_Shard_06.png",
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/2/2c/Mask_Shard_SS.png",
                    sceneCheck: { scene: "Weave_05b", id: "Heart Piece", type: "bool" },
                    unit: 0
                },
                { 
                    name: "蚀阶", 
                    desc: "蚀阶左下角的向上通道，需要蛛攀术与雪灵披风",
                    locationImage: "https://huiji-public.huijistatic.com/hkss/uploads/a/a2/Mapshot_SS_Mask_Shard_16.png",
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/2/2c/Mask_Shard_SS.png",
                    sceneCheck: { scene: "Coral_19b", id: "Heart Piece", type: "bool" },
                    unit: 0
                },
                { 
                    name: "火灵竹丛", 
                    desc: "火灵竹丛右边通道尽头，需要雪灵披风",
                    locationImage: "https://huiji-public.huijistatic.com/hkss/uploads/e/e9/Mapshot_SS_Mask_Shard_15.png",
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/2/2c/Mask_Shard_SS.png",
                    sceneCheck: { scene: "Wisp_07", id: "Heart Piece", type: "bool" },
                    unit: 0
                },
                { 
                    name: "罪石牢狱", 
                    desc: "罪石牢狱的右上角，需要叛教之钥与雪灵披风",
                    locationImage: "https://huiji-public.huijistatic.com/hkss/uploads/d/d4/Mapshot_SS_Mask_Shard_13.png",
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/2/2c/Mask_Shard_SS.png",
                    sceneCheck: { scene: "Slab_17", id: "Heart Piece", type: "bool" },
                    unit: 0
                },
                { 
                    name: "腐汁泽", 
                    desc: "腐汁泽右边的一条通道尽头，需要飞针冲刺，通道里面挤满了沼蛆",
                    locationImage: "https://huiji-public.huijistatic.com/hkss/uploads/4/46/Mapshot_SS_Mask_Shard_14.png",
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/2/2c/Mask_Shard_SS.png",
                    sceneCheck: { scene: "Shadow_13", id: "Heart Piece", type: "bool" },
                    unit: 0
                },
                { 
                    name: "雪灵山", 
                    desc: "在雪灵山冰晶脉窟顶端，需要灵丝升腾",
                    locationImage: "https://huiji-public.huijistatic.com/hkss/uploads/5/5a/Mapshot_SS_Mask_Shard_17.png",
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/2/2c/Mask_Shard_SS.png",
                    sceneCheck: { scene: "Peak_06", id: "Heart Piece", type: "bool" },
                    unit: 0
                },
            ]
        },
        {
            category: "灵丝轴",
            unit: 1,
            max: 9,
            key: "silkMax",
            items: [
                { name: "+1", icon: "assets/wiki_Silk_Spool.png", wiki: "https://hkss.huijiwiki.com/wiki/灵丝轴碎片" },
                { name: "+2", icon: "assets/wiki_Silk_Spool.png", wiki: "https://hkss.huijiwiki.com/wiki/灵丝轴碎片" },
                { name: "+3", icon: "assets/wiki_Silk_Spool.png", wiki: "https://hkss.huijiwiki.com/wiki/灵丝轴碎片" },
                { name: "+4", icon: "assets/wiki_Silk_Spool.png", wiki: "https://hkss.huijiwiki.com/wiki/灵丝轴碎片" },
                { name: "+5", icon: "assets/wiki_Silk_Spool.png", wiki: "https://hkss.huijiwiki.com/wiki/灵丝轴碎片" },
                { name: "+6", icon: "assets/wiki_Silk_Spool.png", wiki: "https://hkss.huijiwiki.com/wiki/灵丝轴碎片" },
                { name: "+7", icon: "assets/wiki_Silk_Spool.png", wiki: "https://hkss.huijiwiki.com/wiki/灵丝轴碎片" },
                { name: "+8", icon: "assets/wiki_Silk_Spool.png", wiki: "https://hkss.huijiwiki.com/wiki/灵丝轴碎片" },
                { name: "+9", icon: "assets/wiki_Silk_Spool.png", wiki: "https://hkss.huijiwiki.com/wiki/灵丝轴碎片" }
            ],
            transform(value) {
                return value - 9;
            },
        },
        {
            category: "灵丝轴碎片",
            unit: 0,
            items: [
                // Silk Spool Fragments (NPC Data)
                { 
                    name: "钟心镇商店", 
                    key: "PurchasedBelltownSpoolSegment",
                    desc: "花费270念珠从芙蕾的商店中购买，需要完成祈愿<b>失踪送货员</b>",
                    locationImage: "https://huiji-public.huijistatic.com/hkss/uploads/f/fa/Mapshot_SS_Frey_01.png",
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/6/63/Spool_Fragment.png",
                    unit: 0
                },
                { 
                    name: "圣歌盟地商店", 
                    key: "MerchantEnclaveSpoolPiece",
                    desc: "花费500念珠从朱比拉娜处购买，需要完成祈愿<b>商贾无踪</b>",
                    locationImage: "https://huiji-public.huijistatic.com/hkss/uploads/3/3c/Mapshot_SS_Jubilana_01.png",
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/6/63/Spool_Fragment.png",
                    unit: 0
                },
                { 
                    name: "小偷商店", 
                    key: "purchasedGrindleSpoolPiece",
                    desc: "花费680念珠从小偷格林德尔处购买，需要雪灵披风",
                    locationImage: "https://huiji-public.huijistatic.com/hkss/uploads/5/5c/Mapshot_SS_Grindle_01.png",
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/6/63/Spool_Fragment.png",
                    unit: 0
                },
                { 
                    name: "跳蚤旅团", 
                    key: "MetCaravanTroupeLeaderJudge",
                    desc: "找到至少12个跳蚤并击败末代裁决者，由跳蚤旅团团长穆什卡赠予",
                    locationImage: "https://huiji-public.huijistatic.com/hkss/uploads/8/84/Mapshot_SS_Flea_Caravan_03.png",
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/6/63/Spool_Fragment.png",
                    unit: 0
                },
                { 
                    name: "谢尔玛祈愿", 
                    desc: "完成祈愿<b>愈伤良方</b>后，由谢尔玛赠与，需要使用白愈钥匙打开通往白愈厅的电梯",
                    customCheck: (save) => save.QuestCompletionData?.savedData?.find(t => t.Name === "Save Sherma")?.Data?.IsCompleted,
                    locationImage: "https://huiji-public.huijistatic.com/hkss/uploads/7/7a/Mapshot_SS_Sherma_08.png",
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/6/63/Spool_Fragment.png",
                    unit: 0
                },

                // === Silk Spool Fragments (Scene Data) ===
                { 
                    name: "骸底镇", 
                    desc: "位于骸底镇上方被苔藓覆盖的一面可打碎的墙壁后面",
                    locationImage: "https://huiji-public.huijistatic.com/hkss/uploads/e/eb/Mapshot_SS_Spool_Fragment_01.png",
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/6/63/Spool_Fragment.png",
                    sceneCheck: { scene: "Bone_11b", id: "Silk Spool", type: "bool" },
                    unit: 0
                },
                { 
                    name: "深坞右下角", 
                    desc: "位于深坞的右下角，需要蛛攀术和飞针冲刺",
                    locationImage: "https://huiji-public.huijistatic.com/hkss/uploads/a/a6/Mapshot_SS_Spool_Fragment_11.png",
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/6/63/Spool_Fragment.png",
                    sceneCheck: { scene: "Dock_03c", id: "Silk Spool", type: "bool" },
                    unit: 0
                },
                { 
                    name: "灰沼", 
                    desc: "位于灰沼，沙克拉长椅上方，需要打开气球机关，需要蛛攀术",
                    locationImage: "https://huiji-public.huijistatic.com/hkss/uploads/b/b7/Mapshot_SS_Spool_Fragment_03.png",
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/6/63/Spool_Fragment.png",
                    sceneCheck: { scene: "Greymoor_02", id: "Silk Spool", type: "bool" },
                    unit: 0
                },
                { 
                    name: "罪石牢狱", 
                    desc: "位于罪石牢狱左侧的开放区域，需要被狱卒蝇抓捕至罪石牢狱，或者通过叛教之钥进入",
                    locationImage: "https://huiji-public.huijistatic.com/hkss/uploads/e/ef/Mapshot_SS_Spool_Fragment_05.png",
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/6/63/Spool_Fragment.png",
                    sceneCheck: { scene: "Peak_01", id: "Silk Spool", type: "bool" },
                    unit: 0
                },
                { 
                    name: "圣堡巨扉圣门", 
                    desc: "位于圣堡巨扉圣门顶端，可以通过敲打天秤上来",
                    locationImage: "https://huiji-public.huijistatic.com/hkss/uploads/c/c6/Mapshot_SS_Spool_Fragment_06.png",
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/6/63/Spool_Fragment.png",
                    sceneCheck: { scene: "Song_19_entrance", id: "Silk Spool", type: "bool" },
                    unit: 0
                },
                { 
                    name: "白愈厅", 
                    desc: "位于白愈厅的电梯井下方，需要使用白愈钥匙打开通往白愈厅的电梯",
                    locationImage: "https://huiji-public.huijistatic.com/hkss/uploads/6/68/Mapshot_SS_Spool_Fragment_08.png",
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/6/63/Spool_Fragment.png",
                    sceneCheck: { scene: "Ward_01", id: "Silk Spool", type: "bool" },
                    unit: 0
                },
                { 
                    name: "圣堡机枢核心", 
                    desc: "位于机枢核心的右下方",
                    locationImage: "https://huiji-public.huijistatic.com/hkss/uploads/b/b9/Mapshot_SS_Spool_Fragment_09.png",
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/6/63/Spool_Fragment.png",
                    sceneCheck: { scene: "Cog_07", id: "Silk Spool", type: "bool" },
                    unit: 0
                },
                { 
                    name: "圣堡工厂右下方", 
                    desc: "位于圣堡工厂的右下方，从第十二席建筑师的房间向右",
                    locationImage: "https://huiji-public.huijistatic.com/hkss/uploads/5/52/Mapshot_SS_Spool_Fragment_10.png",
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/6/63/Spool_Fragment.png",
                    sceneCheck: { scene: "Library_11b", id: "Silk Spool", type: "bool" },
                    unit: 0
                },
                { 
                    name: "圣堡工厂中心", 
                    desc: "位于圣堡工厂的中心",
                    locationImage: "https://huiji-public.huijistatic.com/hkss/uploads/8/85/Mapshot_SS_Spool_Fragment_07.png",
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/6/63/Spool_Fragment.png",
                    sceneCheck: { scene: "Under_10", id: "Silk Spool", type: "bool" },
                    unit: 0
                },
                { 
                    name: "高庭顶端", 
                    desc: "位于高庭的塔楼顶端，需要蛛攀术和飞针冲刺",
                    locationImage: "https://huiji-public.huijistatic.com/hkss/uploads/8/8d/Mapshot_SS_Spool_Fragment_12.png",
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/6/63/Spool_Fragment.png",
                    sceneCheck: { scene: "Hang_03_top", id: "Silk Spool", type: "bool" },
                    unit: 0
                },
                { 
                    name: "忆廊", 
                    desc: "位于忆廊的左侧，翠庭展示区域，需要从四楼进入，需要飞针冲刺和雪灵披风",
                    locationImage: "https://huiji-public.huijistatic.com/hkss/uploads/e/e2/Mapshot_SS_Spool_Fragment_13.png",
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/6/63/Spool_Fragment.png",
                    sceneCheck: { scene: "Arborium_09", id: "Silk Spool", type: "bool" },
                    unit: 0
                },
                { 
                    name: "深坞左下", 
                    desc: "位于深坞，熔炉之女的左下侧",
                    locationImage: "https://huiji-public.huijistatic.com/hkss/uploads/7/79/Mapshot_SS_Spool_Fragment_02.png",
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/6/63/Spool_Fragment.png",
                    sceneCheck: { scene: "Bone_East_13", id: "Silk Spool", type: "bool" },
                    unit: 0
                },
                { 
                    name: "阿特拉织巢", 
                    desc: "位于阿特拉织巢，垂直通道的左侧，需要织忆弦针进入织巢",
                    locationImage: "https://huiji-public.huijistatic.com/hkss/uploads/4/49/Mapshot_SS_Spool_Fragment_04.png",
                    icon: "https://huiji-public.huijistatic.com/hkss/uploads/6/63/Spool_Fragment.png",
                    sceneCheck: { scene: "Weave_11", id: "Silk Spool", type: "bool" },
                    unit: 0
                },
            ]
        },
        {
            category: "织针磨砺",
            unit: 1,
            max: 4,
            key: "nailUpgrades",
            items: [
                { name: "+1", icon: "https://huiji-thumb.huijistatic.com/hkss/uploads/thumb/8/87/Needle_2_Sharpened_Needle.png/54px-Needle_2_Sharpened_Needle.png", wiki: "https://hkss.huijiwiki.com/wiki/织针" },
                { name: "+2", icon: "https://huiji-thumb.huijistatic.com/hkss/uploads/thumb/5/52/Needle_3_Shining_Needle.png/54px-Needle_3_Shining_Needle.png", wiki: "https://hkss.huijiwiki.com/wiki/织针" },
                { name: "+3", icon: "https://huiji-thumb.huijistatic.com/hkss/uploads/thumb/0/09/Needle_4_Hivesteel_Needle.png/54px-Needle_4_Hivesteel_Needle.png", wiki: "https://hkss.huijiwiki.com/wiki/织针" },
                { name: "+4", icon: "https://huiji-thumb.huijistatic.com/hkss/uploads/thumb/f/f0/Needle_5_Pale_Steel_Needle.png/54px-Needle_5_Pale_Steel_Needle.png", wiki: "https://hkss.huijiwiki.com/wiki/织针" }
            ],
        },
        {
            category: "特殊内容",
            unit: 1,
            items: [
                { name: "永绽花", icon: "https://huiji-public.huijistatic.com/hkss/uploads/e/e4/Everbloom.png", checkCollectables: (collectablesMap) => collectablesMap["White Flower"]?.Amount > 0, wiki: "https://hkss.huijiwiki.com/wiki/永绽花" },
            ]
        }
    ]
};
