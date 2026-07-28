# [Holehe](https://github.com/megadose/holehe/) Maltego Transform
👋 Hi there! For any professional inquiries or collaborations, please reach out to me at:
megadose@protonmail.com

📧 Preferably, use your professional email for correspondence. Let's keep it short and sweet, and all in English!


#### For BTC Donations : 1FHDM49QfZX6pJmhjLE5tB2K6CaTLMZpXZ
holehe allows you to check if the mail is used on different sites like twitter, instagram and will retrieve information on sites with the forgotten password function.
Educational purposes only

## 🛠️ For the Installation check the [wiki](https://github.com/megadose/holehe-maltego/wiki/Installation)
## 🔒 Securing the transform server
`python project.py runserver` binds to `0.0.0.0` and serves `/run/<transform>` to anyone who can reach it.
Set `TRANSFORM_AUTH_TOKEN` to require a shared secret on every transform request; it is accepted as an
`Authorization: Bearer <token>` header, as the password of HTTP basic auth, or as `X-Transform-Token`.
Run behind a TLS-terminating reverse proxy (or a real WSGI server) rather than exposing the Flask
development server directly.
## Example
![](Misc/demo.gif)
## 📝 License
[GNU General Public License v3.0](https://www.gnu.org/licenses/gpl-3.0.fr.html)
