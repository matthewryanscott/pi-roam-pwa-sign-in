import { contribute, defineFacet } from "@earendil-works/pi-roam/v1";
import { PageHeadScripts } from "@earendil-works/pi-roam/v1/server";
import { pwaSignIn } from "./plugin.ts";
import { source } from "./signed-out.ts";

export default defineFacet((host) => {
	contribute(host, pwaSignIn.id("paste-link"), (self) => {
		self.contribute(PageHeadScripts, { when: "signedOut", source });
	});
});
