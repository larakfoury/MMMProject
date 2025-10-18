from flask import Flask, jsonify, request
from flask_cors import CORS
import psycopg2
from psycopg2.extras import DictCursor

app = Flask(__name__)
CORS(app)

# Connect to the PostgreSQL database
def get_db_connection():
    conn = psycopg2.connect(
    dbname="mmm",
    user="postgres",
    password="123pass!@#",
    host="localhost",
    port="5432"
    )
    return conn

@app.route('/api/userdata', methods=['GET'])
def get_userdata():
    conn = get_db_connection()
    # Create a cursor that returns rows as dictionaries
    cursor = conn.cursor(cursor_factory=DictCursor)
    cursor.execute('SELECT * FROM users')
    rows = cursor.fetchall()
    conn.close()

    # Convert rows to a list of dictionaries
    data = [dict(row) for row in rows]
    # data = rows
    return jsonify(data)

@app.route('/api/data', methods=['GET'])
def get_data():
    conn = get_db_connection()
    cursor = conn.cursor(cursor_factory=DictCursor)
    cursor.execute('SELECT t.originaltext as group, a.originaltext as goal, b.originaltext as target, c.originaltext as question, i.indicatormetadata_isupdated as isupdated, '+
                   'd.originaltext as desc, e.originaltext as partner, i.indicatormetadata_code as code FROM public.indicatormetadata i, public."TextContent" as t, ' +
        ' public."TextContent" as a, public."TextContent" as b, public."TextContent" as c , public."TextContent" as d, public."TextContent" as e ' +
        ' where i.indicatormetadata_group_id = t.textcontent_id ' +
        ' and i.indicatormetadata_goal_id = a.textcontent_id ' +
        ' and i.indicatormetadata_target_id = b.textcontent_id ' +
        ' and i.indicatormetadata_question_id = c.textcontent_id ' +
        ' and i.indicatormetadata_desc_id = d.textcontent_id ' +
        ' and i.indicatormetadata_partner_id = e.textcontent_id ' +
        ' and t.originallanguageid=1 ' +
        ' ORDER BY indicatormetadata_id ASC ')
    rows = cursor.fetchall()
    conn.close()

    # Convert rows to a list of dictionaries
    data = [dict(row) for row in rows]
    # data = rows
    return jsonify(data)

@app.route('/api/validatedata', methods=['POST'])
def isAuthenticated():
    data = request.get_json()
    conn = get_db_connection()
    cursor = conn.cursor(cursor_factory=DictCursor)
    
    
    cursor.execute('SELECT * FROM public."users" as u left join public."role" as r on u.role_id = r.role_id left join public."country" as c on u.country_id = c.country_id where u.user_name = \''+ 
                    data["username"]+'\'' + ' and u.password = \''+ data["password"] + '\';')
    rows = cursor.fetchall()
    conn.close()

    # Convert rows to a list of dictionaries
    data = [dict(row) for row in rows]
    # data = rows
    response = jsonify(data)
    response.headers.add('Access-Control-Allow-Origin', '*')
    return response

@app.route('/api/getCountryCategoryList', methods=['POST'])
def getCountryCategoryList():
    data = request.get_json()
    conn = get_db_connection()
    cursor = conn.cursor(cursor_factory=DictCursor)
    
    
    cursor.execute('select coalesce(tc.originaltext, tr.translation) as countryname, COALESCE(tc1.originaltext, tr1.translation) as categoryname,  ' +
            'c.country_id as countryid, cc.countrycategory_id as countrycategoryid, cc.category_type as categorytype'
            ' from country as c inner join "TextContent" as tc on tc.textcontent_id = c."countryname_Id" and tc.sourcetable =\'country\' ' +
            ' left join "Translations" as tr on tc.textcontent_id = tr.textcontent_id ' +
            ' inner join countries_categories as ccat on c.country_id = ccat.country_id ' +
            ' inner join countrycategory as cc on cc.countrycategory_id = ccat.countrycategory_id inner join "TextContent" as tc1 ' +
            ' on tc1.textcontent_id = cc."countrycategoryname_Id" ' +
            ' left join "Translations" as tr1 on tc1.textcontent_id = tr1.textcontent_id and tc1.sourcetable =\'countrycategory\' ' +
            ' inner join "Language" as l on l.language_id = tc.originallanguageid and l.language_id = tc1.originallanguageid ' +
            ' or (l.language_id = tr1.language_id and l.language_id = tr.language_id)  where l.language_id = \'' + data["language"] + '\';')
    rows = cursor.fetchall()
    conn.close()

    # Convert rows to a list of dictionaries
    data = [dict(row) for row in rows]
    # data = rows
    response = jsonify(data)
    response.headers.add('Access-Control-Allow-Origin', '*')
    return response


@app.route('/api/insertCountryCategory', methods=['POST'])
def insertCountryCategoryDB():
    try:
        data = request.get_json()
        conn = get_db_connection()
        cursor = conn.cursor(cursor_factory=DictCursor)
        
        countryid = data["countryid"] 
        countrycategoryid = data["countrycategoryid"] 
        cursor.execute('INSERT INTO public.countries_categories(country_id, countrycategory_id) '
                    ' VALUES (%s, %s )', (countryid, countrycategoryid))
        # Commit the transaction
        conn.commit()
        conn.close()
        
        # Return a success message as a response
        return jsonify({"message": "Data inserted successfully!"})
    except psycopg2.Error as e:
        # Rollback in case of error
        conn.rollback()

        # Log the error for debugging (optional)
        print(f"Error occurred: {e}")

        # Return error response to the client
        return jsonify({"error": str(e)}), 500

    except Exception as e:
        # Catch any other general exception
        print(f"Unexpected error: {e}")
    return jsonify({"error": "An unexpected error occurred"}), 500



@app.route('/api/insertIndicators', methods=['POST'])
def insertIndicators():
    try:
        data = request.get_json()
        conn = get_db_connection()
        cursor = conn.cursor(cursor_factory=DictCursor)
        
        countryid = data["countryid"] 
        countrycategoryid = data["countrycategoryid"] 
        cursor.execute('INSERT INTO public.countries_categories(country_id, countrycategory_id) '
                    ' VALUES (%s, %s )', (countryid, countrycategoryid))
        # Commit the transaction
        conn.commit()
        conn.close()
        
        # Return a success message as a response
        return jsonify({"message": "Data inserted successfully!"})
    except psycopg2.Error as e:
        # Rollback in case of error
        conn.rollback()

        # Log the error for debugging (optional)
        print(f"Error occurred: {e}")

        # Return error response to the client
        return jsonify({"error": str(e)}), 500

    except Exception as e:
        # Catch any other general exception
        print(f"Unexpected error: {e}")
    return jsonify({"error": "An unexpected error occurred"}), 500

@app.route('/api/getCountryList', methods=['POST'])
def getCountryList():
    data = request.get_json()
    conn = get_db_connection()
    cursor = conn.cursor(cursor_factory=DictCursor)
    
    
    cursor.execute('SELECT * FROM public."country" as c inner join public."TextContent" as tc on tc.textcontent_id = c."countryname_Id" ' 
                'and tc.sourcetable =\'country\'  left join public."Translations" as tr on tc.textcontent_id = tr."textcontent_id" '
                ' left join public."Language" as l on tr.language_id= l."language_id" ')
    rows = cursor.fetchall()
    conn.close()

    # Convert rows to a list of dictionaries
    data = [dict(row) for row in rows]
    # data = rows
    response = jsonify(data)
    response.headers.add('Access-Control-Allow-Origin', '*')
    return response

if __name__ == '__main__':
    app.run(debug=True, port=5002)


