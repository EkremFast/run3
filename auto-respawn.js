(function () {
	var respawnWindowClass = window._0x217368;

	if (!respawnWindowClass || !respawnWindowClass.prototype ||
		!respawnWindowClass.prototype.show ||
		!respawnWindowClass.prototype.respawnAs) {
		console.error("Could not enable automatic respawning.");
		return;
	}

	var originalShow = respawnWindowClass.prototype.show;
	respawnWindowClass.prototype.show = function () {
		var result = originalShow.apply(this, arguments);
		var respawnWindow = this;
		respawnWindow.set_alpha(0);

		window.setTimeout(function () {
			if (!respawnWindow.get_visible()) {
				return;
			}

			function tryRespawn(character) {
				respawnWindow.respawnAs(character);
				if (respawnWindow.chosenCharacter == null) {
					respawnWindow.set_alpha(1);
				}
			}

			var icons = respawnWindow.characterIcons;
			var preferred = respawnWindow.currentIndex;
			if (preferred >= 0 && icons.get(preferred).get_visible()) {
				tryRespawn(icons.get(preferred).character);
				return;
			}

			for (var i = 0; i < icons.get_length(); i++) {
				var icon = icons.get(i);
				if (icon.get_visible()) {
					tryRespawn(icon.character);
					return;
				}
			}
			respawnWindow.set_alpha(1);
		}, 700);

		return result;
	};
})();
