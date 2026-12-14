"""Atoll integration for Endurain 0.21.2. Changes are confined to the disposable app layer."""
import os
from pathlib import Path

root = Path("/app/backend")
Path("/setup/setup.json").unlink(missing_ok=True)

def edit(file, old, replacement):
    source = root / file
    text = source.read_text()
    if text.count(replacement) == 1:
        return
    if text.count(old) != 1:
        raise SystemExit(f"Review the Endurain integration for {file}")
    source.write_text(text.replace(old, replacement))

# Only the private StartOS action should reveal the onboarding token.
edit("modules/auth/onboarding/scheduled_jobs.py", '''    logger.warning(
        "First-run onboarding required: no account exists yet. Open Endurain in a browser and enter the setup token",
        extra=core_logger.context(console=True, setup_token=token),
    )''', '''    import json, os, tempfile
    with tempfile.NamedTemporaryFile(mode="w", dir="/setup", delete=False) as handle:
        json.dump({"token": token}, handle)
    os.replace(handle.name, "/setup/setup.json")''')

# A route should work offline. Avoid even resolving a map host in private mode.
edit("core/geocoding.py", '    if config is None:\n        return jasil_settings.GeocodingSettings()', '''    if __import__("os").getenv("STARTOS_ONLINE_MAPS") != "true" or config is None:
        return jasil_settings.GeocodingSettings()''')
edit("core/route_map.py", '    addresses = _ensure_safe_url(sample_url)', '''    online = __import__("os").getenv("STARTOS_ONLINE_MAPS") == "true"
    addresses = _ensure_safe_url(sample_url) if online else ("",)''')
edit("core/route_map.py", '        if urlparse(url).hostname != self._pinned_host:', '''        if __import__("os").getenv("STARTOS_ONLINE_MAPS") != "true":
            from startos_tiles import blank
            return 200, blank()
        if urlparse(url).hostname != self._pinned_host:''')
edit("modules/server_settings/schema.py", 'class ServerSettingsReadPublic(ServerSettingsBase):', '''from pydantic import field_serializer as _startos_serializer
class ServerSettingsReadPublic(ServerSettingsBase):''')
edit("modules/server_settings/schema.py", 'class LoginPhotoRead(BaseModel):', '''    @_startos_serializer("tileserver_url")
    def display_tiles(self, value: str) -> str:
        if __import__("os").getenv("STARTOS_ONLINE_MAPS") == "true":
            return value
        import base64
        from startos_tiles import blank
        return "data:image/png;base64," + base64.b64encode(blank()).decode("ascii")

class LoginPhotoRead(BaseModel):''')
