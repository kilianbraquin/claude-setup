function proofread --description 'Proofread the clipboard text with the proofread agent'
    set -l original (pbpaste)
    if test -z "$original"
        echo 'proofread: clipboard is empty' >&2
        return 1
    end

    # An empty working directory keeps the CLAUDE.md and settings of the current project out of the run.
    set -l working_directory (mktemp -d)
    set -l corrected (string join \n -- $original | sh -c 'cd "$1" && shift && exec "$@"' sh $working_directory \
        claude --agent proofread -p --strict-mcp-config --disable-slash-commands --no-session-persistence)
    set -l claude_status $status
    rm -r $working_directory
    if test $claude_status -ne 0
        echo "proofread: claude exited with status $claude_status, clipboard left unchanged" >&2
        return $claude_status
    end
    if test -z "$corrected"
        echo 'proofread: empty output, clipboard left unchanged' >&2
        return 1
    end

    string join \n -- $corrected | pbcopy
end
