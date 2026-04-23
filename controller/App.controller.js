sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/VBox",
    "sap/m/HBox",
    "sap/m/Text",
    "sap/m/Title",
    "sap/m/Label",
    "sap/m/Avatar",
    "sap/m/ProgressIndicator",
    "sap/m/ObjectStatus",
    "sap/m/MessageToast",
    "sap/ui/core/Icon"
], function (Controller, VBox, HBox, Text, Title, Label, Avatar, ProgressIndicator, ObjectStatus, MessageToast, Icon) {
    "use strict";

    return Controller.extend("portfolio.controller.App", {
        onInit: function () {
            var that = this;
            setTimeout(function () {
                that._buildAll();
            }, 600);
        },

        _buildAll: function () {
            this._buildEducation();
            this._buildExperience();
            this._buildProjects();
            this._buildSkills();
            this._buildAchievements();
        },

        onNavPress: function (oEvent) {
            var sId = oEvent.getSource().data("section");
            var el = this.byId(sId);
            if (el && el.getDomRef()) {
                el.getDomRef().scrollIntoView({ behavior: "smooth" });
            }
        },

        onEmailPress: function () {
            sap.m.URLHelper.triggerEmail("ayishaiffahkavungal@gmail.com");
        },

        onLinkedInPress: function () {
            sap.m.URLHelper.redirect("https://www.linkedin.com/in/ayisha-iffah-128b9223b", true);
        },

        onCallPress: function () {
            sap.m.URLHelper.triggerTel("+918089774023");
        },

        _buildEducation: function () {
            var oBox = this.byId("educationContent");
            var aEdu = this.getView().getModel().getProperty("/education");
            var oBg = ["Accent1", "Accent8", "Accent3"];
            var oWrap = new HBox({ wrap: "Wrap", justifyContent: "Center" });

            aEdu.forEach(function (e, i) {
                var c = new VBox({ width: "340px" });
                c.addStyleClass("customCard eduCardBg sapUiSmallMarginEnd sapUiSmallMarginBottom");

                var h = new HBox({ alignItems: "Center" });
                h.addStyleClass("sapUiSmallMarginBottom");
                var av = new Avatar({ icon: "sap-icon://education", displaySize: "S", backgroundColor: oBg[i] });
                h.addItem(av);

                var t = new VBox();
                t.addStyleClass("cardHeaderText sapUiTinyMarginBegin");
                t.addItem(new Title({ text: e.institution, level: "H6", wrapping: true }));
                t.addItem(new Label({ text: e.period, wrapping: true }).addStyleClass("cardSubtitle"));
                h.addItem(t);
                c.addItem(h);

                c.addItem(new Text({ text: e.degree, wrapping: true }).addStyleClass("sapUiTinyMarginBottom"));

                var s = new HBox({ alignItems: "Center" });
                s.addItem(new Icon({ src: "sap-icon://performance" }).addStyleClass("scoreIcon"));
                s.addItem(new Label({ text: e.score, design: "Bold" }).addStyleClass("scoreLabel"));
                c.addItem(s);

                var pi = new ProgressIndicator({ percentValue: e.scorePercent, displayValue: e.scorePercent + "%", state: "Success" });
                pi.addStyleClass("sapUiTinyMarginTop");
                c.addItem(pi);

                oWrap.addItem(c);
            });
            oBox.addContent(oWrap);
        },

        _buildExperience: function () {
            var oBox = this.byId("experienceContent");
            var aExp = this.getView().getModel().getProperty("/experience");
            var aBg = ["Accent1", "Accent3", "Accent5"];
            var aSt = ["Success", "Warning", "Information"];

            aExp.forEach(function (exp, i) {
                var row = new HBox();
                row.addStyleClass("timelineItem sapUiSmallMarginBottom");

                var dot = new VBox({ alignItems: "Center" });
                dot.addStyleClass("timelineLine");
                var ini = exp.company.substring(0, 3);
                dot.addItem(new Avatar({ initials: ini, displaySize: "S", backgroundColor: aBg[i] }));
                row.addItem(dot);

                var card = new VBox({ width: "100%" });
                card.addStyleClass("customCard timelineCard sapUiTinyMarginBegin");

                var titleBox = new VBox();
                titleBox.addItem(new Title({ text: exp.company + " - " + exp.role, level: "H5", wrapping: true }));
                var statusBox = new HBox({ justifyContent: "SpaceBetween", alignItems: "Center", wrap: "Wrap" });
                statusBox.addItem(new Label({ text: exp.type === "work" ? "Full-time" : "Internship" }).addStyleClass("expType"));
                statusBox.addItem(new ObjectStatus({ text: exp.period, state: aSt[i], icon: "sap-icon://calendar" }));
                titleBox.addItem(statusBox);
                card.addItem(titleBox);

                card.addItem(new Text({ text: exp.description, wrapping: true }).addStyleClass("sapUiTinyMarginTop"));

                var tags = new HBox({ wrap: "Wrap" });
                tags.addStyleClass("sapUiSmallMarginTop tagContainer");
                exp.tags.forEach(function (tag) {
                    tags.addItem(new ObjectStatus({ text: tag, inverted: true, state: aSt[i] }).addStyleClass("skillTag"));
                });
                card.addItem(tags);
                row.addItem(card);
                oBox.addContent(row);
            });
        },

        _buildProjects: function () {
            var oBox = this.byId("projectsContent");
            var aProj = this.getView().getModel().getProperty("/projects");
            var aBg = ["Accent1", "Accent8", "Accent3"];
            var oWrap = new HBox({ wrap: "Wrap", justifyContent: "Center" });

            aProj.forEach(function (p, i) {
                var c = new VBox({ width: "340px" });
                c.addStyleClass("customCard projectCard sapUiSmallMarginEnd sapUiSmallMarginBottom");

                var h = new HBox({ alignItems: "Center" });
                h.addStyleClass("sapUiSmallMarginBottom");
                h.addItem(new Avatar({ icon: p.icon, displaySize: "S", backgroundColor: aBg[i] }));
                var ht = new VBox();
                ht.addStyleClass("cardHeaderText sapUiTinyMarginBegin");
                ht.addItem(new Title({ text: p.name, level: "H4", wrapping: true }));
                ht.addItem(new Label({ text: p.subtitle, wrapping: true }).addStyleClass("cardSubtitle"));
                h.addItem(ht);
                c.addItem(h);

                c.addItem(new Text({ text: p.description, wrapping: true }).addStyleClass("sapUiTinyMarginBottom"));

                var tags = new HBox({ wrap: "Wrap" });
                tags.addStyleClass("tagContainer");
                p.tags.forEach(function (tag) {
                    tags.addItem(new ObjectStatus({ text: tag, inverted: true, state: "Information" }).addStyleClass("skillTag"));
                });
                c.addItem(tags);
                oWrap.addItem(c);
            });
            oBox.addContent(oWrap);
        },

        _buildSkills: function () {
            var oBox = this.byId("skillsContent");
            var oSkills = this.getView().getModel().getProperty("/skills");
            var oWrap = new HBox({ wrap: "Wrap", justifyContent: "Center" });

            var sections = [
                { title: "Programming Languages", icon: "sap-icon://syntax", data: oSkills.programming, bg: "Accent1" },
                { title: "Frameworks", icon: "sap-icon://database", data: oSkills.frameworks, bg: "Accent8" },
                { title: "DevOps & Tools", icon: "sap-icon://wrench", data: oSkills.tools, bg: "Accent3" }
            ];

            sections.forEach(function (sec) {
                var c = new VBox({ width: "340px" });
                c.addStyleClass("customCard sapUiSmallMarginEnd sapUiSmallMarginBottom");
                var h = new HBox({ alignItems: "Center" });
                h.addStyleClass("sapUiSmallMarginBottom");
                h.addItem(new Avatar({ icon: sec.icon, displaySize: "S", backgroundColor: sec.bg }));
                h.addItem(new Title({ text: sec.title, level: "H5", wrapping: true }).addStyleClass("sapUiTinyMarginBegin"));
                c.addItem(h);

                sec.data.forEach(function (skill) {
                    c.addItem(new Label({ text: skill.name }).addStyleClass("sapUiTinyMarginTop"));
                    var st = skill.level >= 80 ? "Success" : skill.level >= 70 ? "Warning" : "None";
                    c.addItem(new ProgressIndicator({ percentValue: skill.level, displayValue: skill.level + "%", state: st }));
                });
                oWrap.addItem(c);
            });
            oBox.addContent(oWrap);

            var aInt = this.getView().getModel().getProperty("/interests");
            var intBox = new HBox({ wrap: "Wrap", justifyContent: "Center" });
            intBox.addStyleClass("sapUiMediumMarginTop");
            aInt.forEach(function (item) {
                var chip = new HBox({ alignItems: "Center" });
                chip.addStyleClass("interestChip sapUiTinyMarginEnd sapUiTinyMarginBottom");
                chip.addItem(new Icon({ src: item.icon }).addStyleClass("chipIcon"));
                chip.addItem(new Label({ text: item.name }).addStyleClass("sapUiTinyMarginBegin"));
                intBox.addItem(chip);
            });
            oBox.addContent(intBox);
        },

        _buildAchievements: function () {
            var oBox = this.byId("achievementsContent");
            var oWrap = new HBox({ wrap: "Wrap", justifyContent: "Center" });

            var aAch = this.getView().getModel().getProperty("/achievements");
            var achCard = new VBox({ width: "500px" });
            achCard.addStyleClass("customCard sapUiSmallMarginEnd sapUiSmallMarginBottom");
            var achH = new HBox({ alignItems: "Center" });
            achH.addStyleClass("sapUiSmallMarginBottom");
            achH.addItem(new Avatar({ icon: "sap-icon://sys-enter-2", displaySize: "S", backgroundColor: "Accent3" }));
            achH.addItem(new Title({ text: "Achievements", level: "H5" }).addStyleClass("sapUiTinyMarginBegin"));
            achCard.addItem(achH);
            aAch.forEach(function (a) {
                var r = new HBox({ alignItems: "Center" });
                r.addStyleClass("sapUiTinyMarginBottom");
                r.addItem(new Icon({ src: a.icon }).addStyleClass("achIcon"));
                r.addItem(new Text({ text: a.text, wrapping: true }).addStyleClass("sapUiTinyMarginBegin"));
                achCard.addItem(r);
            });
            oWrap.addItem(achCard);

            var aCert = this.getView().getModel().getProperty("/certifications");
            var certCard = new VBox({ width: "500px" });
            certCard.addStyleClass("customCard sapUiSmallMarginEnd sapUiSmallMarginBottom");
            var certH = new HBox({ alignItems: "Center" });
            certH.addStyleClass("sapUiSmallMarginBottom");
            certH.addItem(new Avatar({ icon: "sap-icon://certificate", displaySize: "S", backgroundColor: "Accent1" }));
            certH.addItem(new Title({ text: "Certifications", level: "H5" }).addStyleClass("sapUiTinyMarginBegin"));
            certCard.addItem(certH);
            aCert.forEach(function (ct) {
                var r = new HBox({ alignItems: "Center" });
                r.addStyleClass("sapUiTinyMarginBottom");
                r.addItem(new Icon({ src: ct.icon }).addStyleClass("achIcon"));
                r.addItem(new Text({ text: ct.name, wrapping: true }).addStyleClass("sapUiTinyMarginBegin"));
                certCard.addItem(r);
            });
            oWrap.addItem(certCard);
            oBox.addContent(oWrap);
        }
    });
});